<script lang="ts">
	import { enhance } from '$app/forms';

	interface Props {
		isModalOpen?: boolean;
		title?: string;
		onclose?: () => void;
	}

	let { isModalOpen = false, title = 'Add Guest', onclose }: Props = $props();

	// Form state
	let formName = $state('');
	let formEmail = $state('');
	let formPhone = $state('');
	let formStatus = $state<'pending' | 'attending' | 'declined'>('pending');
	let localError = $state<string | null>(null);
	let isSubmitting = $state(false);

	// Client-side validation state
	let emailError = $state<string | null>(null);
	let phoneError = $state<string | null>(null);

	/**
	 * Validate email format
	 * Requirements: must have @ and . after @
	 */
	function validateEmailFormat(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email.trim());
	}

	/**
	 * Validate phone format
	 * Requirements: exactly 10 digits
	 */
	function validatePhoneFormat(phone: string): boolean {
		const phoneDigitsOnly = phone.replace(/\D/g, '');
		return phoneDigitsOnly.length === 10;
	}

	/**
	 * Handle email input change
	 * Validates format and provides real-time feedback
	 */
	function handleEmailChange() {
		emailError = null;

		if (formEmail.trim()) {
			if (!validateEmailFormat(formEmail)) {
				emailError = 'Email must contain @ and . (e.g., user@domain.com)';
			}
		}
	}

	/**
	 * Handle phone input change
	 * Validates format and provides real-time feedback
	 */
	function handlePhoneChange() {
		phoneError = null;

		if (formPhone.trim()) {
			if (!validatePhoneFormat(formPhone)) {
				const digitsOnly = formPhone.replace(/\D/g, '');
				phoneError = `Phone must be exactly 10 digits. You have ${digitsOnly.length} digits.`;
			}
		}
	}

	/**
	 * Handle form submission
	 * Validates all fields before sending
	 */
	function handleSubmit(e: Event) {
		// Reset errors
		localError = null;
		emailError = null;
		phoneError = null;

		// Validate name
		if (!formName.trim()) {
			localError = 'Please enter a name';
			return;
		}

		// Validate email exists
		if (!formEmail.trim()) {
			localError = 'Please enter an email';
			return;
		}

		// Validate email format
		if (!validateEmailFormat(formEmail)) {
			localError = 'Email must be in valid format (example: user@domain.com)';
			return;
		}

		// Validate phone if provided
		if (formPhone.trim()) {
			if (!validatePhoneFormat(formPhone)) {
				const digitsOnly = formPhone.replace(/\D/g, '');
				localError = `Phone must be exactly 10 digits (you entered ${digitsOnly.length} digits)`;
				return;
			}
		}

		// All validations passed - form will submit via enhance
	}

	/**
	 * Handle closing the modal
	 * Resets all form fields and errors
	 */
	function handleClose() {
		if (!isSubmitting) {
			formName = '';
			formEmail = '';
			formPhone = '';
			formStatus = 'pending';
			localError = null;
			emailError = null;
			phoneError = null;
			if (onclose) {
				onclose();
			}
		}
	}

	/**
	 * Handle backdrop click to close modal
	 * Only closes if clicking on the backdrop itself
	 */
	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			handleClose();
		}
	}

	/**
	 * Handle keyboard events
	 * Closes modal when Escape key is pressed
	 */
	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && !isSubmitting) {
			handleClose();
		}
	}
</script>

{#if isModalOpen}
	<!-- Modal Backdrop -->
	<div
		class="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4"
		onclick={handleBackdropClick}
		onkeydown={handleKeydown}
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		tabindex="-1"
	>
		<!-- Modal Content -->
		<div
			class="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => e.stopPropagation()}
			role="presentation"
		>
			<!-- MODAL HEADER -->
			<div class="flex items-center justify-between p-6 border-b border-gray-200">
				<h2 id="modal-title" class="text-xl font-semibold text-gray-900">
					{title}
				</h2>
				<button
					type="button"
					onclick={handleClose}
					disabled={isSubmitting}
					class="text-gray-400 hover:text-gray-600 disabled:opacity-50 transition-colors"
					aria-label="Close modal"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>

			<!--  MODAL BODY  -->
			<form
				onsubmit={handleSubmit}
				action="?/createGuest"
				method="POST"
				use:enhance={() => {
					isSubmitting = true;
					return async ({ result, update }) => {
						await update();
						
						// Handle server-side errors
						if (result.type === 'error' || result.type === 'failure') {
							localError = result.data?.message || 'An error occurred. Please try again.';
						}
						
						isSubmitting = false;
						
						// Close modal on success
						if (result.type === 'success') {
							handleClose();
						}
					};
				}}
				class="p-6 space-y-4"
			>
				<!--  Error Alert  -->
				{#if localError}
					<div
						class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm"
						role="alert"
					>
						<div class="flex gap-2">
							<span>!!</span>
							<span>{localError}</span>
						</div>
					</div>
				{/if}

				<!--  Name Field  -->
				<div>
					<label for="name" class="block text-sm font-medium text-gray-700 mb-1">
						Name <span class="text-red-500">*</span>
					</label>
					<input
						type="text"
						id="name"
						name="name"
						bind:value={formName}
						disabled={isSubmitting}
						class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
						placeholder="Enter guest name"
						required
						aria-label="Guest name"
					/>
				</div>

				<!--  Email Field  -->
				<div>
					<label for="email" class="block text-sm font-medium text-gray-700 mb-1">
						Email <span class="text-red-500">*</span>
					</label>
					<input
						type="email"
						id="email"
						name="email"
						bind:value={formEmail}
						oninput={handleEmailChange}
						disabled={isSubmitting}
						class={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors ${
							emailError
								? 'border-red-500 focus:ring-red-500'
								: 'border-gray-300 focus:ring-blue-500'
						}`}
						placeholder="example@domain.com"
						
						required
						aria-label="Guest email address"
						aria-describedby={emailError ? 'email-error' : undefined}
					/>
					{#if emailError}
						<p id="email-error" class="text-xs text-red-600 mt-1">
							{emailError}
						</p>
					{:else}
						<p class="text-xs text-gray-500 mt-1">
							Must contain @ and . (e.g., user@domain.com)
						</p>
					{/if}
				</div>

				<!--  Phone Field  -->
				<div>
					<label for="phone" class="block text-sm font-medium text-gray-700 mb-1">
						Phone <span class="text-gray-400 text-xs">(Optional - 10 digits)</span>
					</label>
					<input
						type="tel"
						id="phone"
						name="phone"
						bind:value={formPhone}
						oninput={handlePhoneChange}
						disabled={isSubmitting}
						class={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors ${
							phoneError
								? 'border-red-500 focus:ring-red-500'
								: 'border-gray-300 focus:ring-blue-500'
						}`}
						placeholder="9876543210"
						maxlength="20"
						aria-label="Guest phone number"
						aria-describedby={phoneError ? 'phone-error' : undefined}
					/>
					{#if phoneError}
						<p id="phone-error" class="text-xs text-red-600 mt-1">
							{phoneError}
						</p>
					{:else if formPhone.trim()}
						<p class="text-xs text-green-600 mt-1">
							✓ Valid phone format
						</p>
					{:else}
						<p class="text-xs text-gray-500 mt-1">
							Enter 10 digits (e.g., 9876543210)
						</p>
					{/if}
				</div>

				<!--  Status Field  -->
				<div>
					<label for="status" class="block text-sm font-medium text-gray-700 mb-1">
						RSVP Status
					</label>
					<select
						id="status"
						name="status"
						bind:value={formStatus}
						disabled={isSubmitting}
						class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
						aria-label="Guest RSVP status"
					>
						<option value="pending">? Maybe</option>
						<option value="attending">✓ Yes, I'll be there!</option>
						<option value="declined">✗ Sorry, can't make it</option>
					</select>
				</div>

				<!--  MODAL FOOTER  -->
				<div class="flex gap-3 pt-4 border-t border-gray-200">
					<!-- Submit Button -->
					<button
						type="submit"
						disabled={isSubmitting || !!emailError || !!phoneError}
						class="flex-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white px-4 py-2 rounded-md font-medium transition-colors disabled:cursor-not-allowed"
						aria-busy={isSubmitting}
					>
						{isSubmitting ? 'Saving...' : '✓ Save Guest'}
					</button>

					<!-- Cancel Button -->
					<button
						type="button"
						onclick={handleClose}
						disabled={isSubmitting}
						class="flex-1 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 disabled:bg-gray-100 text-gray-700 px-4 py-2 rounded-md font-medium transition-colors disabled:cursor-not-allowed"
					>
						Cancel
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<style>
	/* Optional: Smooth animations */
	:global(.modal-enter) {
		animation: fadeIn 0.3s ease-in-out;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: scale(0.95);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}
</style>
