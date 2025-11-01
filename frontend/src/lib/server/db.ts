import { PrismaClient } from '@prisma/client';

// Initialize Prisma Client
const prisma = new PrismaClient();

export const db = {
  // Get all guests or filter by status
  async getGuests(status?: string) {
    try {
      const guests = status
        ? await prisma.guest.findMany({
            where: { status },
            orderBy: { created_at: 'asc' }
          })
        : await prisma.guest.findMany({
            orderBy: { created_at: 'asc' }
          });

      return guests;
    } catch (err) {
      console.error('Database error:', err);
      throw err;
    }
  },

  // Get single guest by ID
  async getGuest(id: number) {
    try {
      const guest = await prisma.guest.findUnique({
        where: { id }
      });

      if (!guest) {
        throw new Error('Guest not found');
      }

      return guest;
    } catch (err) {
      console.error('Database error:', err);
      throw err;
    }
  },

  // Create new guest
  async createGuest(data: {
    name: string;
    email: string;
    phone?: string;
    status: string;
  }) {
    try {
      const guest = await prisma.guest.create({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          status: data.status,
          created_at: new Date()
        }
      });

      return guest;
    } catch (err) {
      console.error('Database error:', err);
      throw err;
    }
  },

  // Delete guest
  async deleteGuest(id: number) {
    try {
      await prisma.guest.delete({
        where: { id }
      });
    } catch (err) {
      console.error('Database error:', err);
      throw err;
    }
  }
};
