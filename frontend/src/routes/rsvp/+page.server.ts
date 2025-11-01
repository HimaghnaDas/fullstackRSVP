import { error } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  status: 'pending' | 'attending' | 'declined';
  created_at: Date;
}

//  Load guests on server-side page load
export const load = (async () => {
  try {
    const guests = await prisma.guest.findMany({
      orderBy: { created_at: 'asc' }
    });
    return { guests };
  } catch (err) {
    console.error('Failed to load guests:', err);
    throw error(500, 'Failed to load guests');
  }
}) satisfies PageServerLoad;

// Validation Functions
function validateEmail(email: string): boolean {
  // Must contain @ and . after @
  // Format: something@domain.extension
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

function validatePhone(phone: string): boolean {
  // Must be exactly 10 digits (no dashes, spaces, or other characters)
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone.trim());
}

// ✅ Server Actions
export const actions = {
  // Create a new guest
  createGuest: async ({ request }) => {
    if (request.method !== 'POST') {
      throw error(405, 'Method not allowed');
    }

    const formData = await request.formData();
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = (formData.get('phone') as string) || null;
    const status = (formData.get('status') as string) || 'pending';

    //  VALIDATION 

    // 1. Check name
    if (!name?.trim()) {
      throw error(400, 'Name is required');
    }

    // 2. Check email exists
    if (!email?.trim()) {
      throw error(400, 'Email is required');
    }

    // 3. Validate email format (must contain @ and .)
    if (!validateEmail(email)) {
      throw error(400, 'Email must be in valid format (example@domain.com)');
    }

    // 4. Check for DUPLICATE EMAIL - query database
    const existingGuest = await prisma.guest.findUnique({
      where: { email: email.trim().toLowerCase() }
    });

    if (existingGuest) {
      throw error(400, `Email "${email}" already exists! Use a different email.`);
    }

    // 5. Validate phone if provided
    if (phone && phone.trim()) {
      // Remove all non-digit characters to check
      const phoneDigitsOnly = phone.trim().replace(/\D/g, '');
      
      if (!validatePhone(phoneDigitsOnly)) {
        throw error(400, 'Phone number must be exactly 10 digits (e.g., 9876543210)');
      }
    }

    // 6. Validate status
    if (!['pending', 'attending', 'declined'].includes(status)) {
      throw error(400, 'Invalid status selected');
    }

    // ========== CREATE GUEST ==========
    try {
      const guest = await prisma.guest.create({
        data: {
          name: name.trim(),
          email: email.trim().toLowerCase(), // Store as lowercase for consistency
          phone: phone ? phone.trim().replace(/\D/g, '') : null, // Store only digits
          status
        }
      });

      return { success: true, guest };
    } catch (err: any) {
      console.error('Failed to create guest:', err);
      
      // Handle database unique constraint error
      if (err.code === 'P2002') {
        throw error(400, 'Email already exists in the system');
      }
      
      throw error(500, 'Failed to create guest. Please try again.');
    }
  },

  // Delete a guest
  deleteGuest: async ({ request }) => {
    if (request.method !== 'POST') {
      throw error(405, 'Method not allowed');
    }

    const formData = await request.formData();
    const id = parseInt(formData.get('id') as string);

    if (!id) {
      throw error(400, 'Guest ID is required');
    }

    try {
      await prisma.guest.delete({
        where: { id }
      });
      return { success: true, message: 'Guest deleted successfully' };
    } catch (err) {
      console.error('Failed to delete guest:', err);
      throw error(500, 'Failed to delete guest');
    }
  }
} satisfies Actions;
