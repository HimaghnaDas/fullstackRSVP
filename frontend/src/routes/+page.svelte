<script lang="ts">
	import { goto } from '$app/navigation';
</script>

<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
	<!-- Navigation Bar (Optional) -->
	<nav class="bg-white shadow-sm">
		<div class="container mx-auto px-6 py-4 flex items-center justify-between">
			<div class="flex items-center gap-2">
				<div class="text-2xl">📋</div>
				<h1 class="text-xl font-bold text-gray-900">Event RSVP Manager</h1>
			</div>
		</div>
	</nav>

	<!-- Main Hero Section -->
	<div class="container mx-auto px-6 py-20">
		<div class="max-w-3xl mx-auto">
			<!-- Hero Content -->
			<div class="text-center mb-16">
				<div class="text-6xl mb-4">🎉</div>
				<h2 class="text-5xl font-bold text-gray-900 mb-4">Event RSVP Manager</h2>
				<p class="text-xl text-gray-600 mb-4">
					Manage your event guest list and track RSVP responses efficiently
				</p>
				<p class="text-lg text-gray-500 mb-8">
					Add guests, track their RSVP status, and organize your event seamlessly
				</p>

				<!-- Primary CTA Button -->
				<button
					onclick={() => goto('/rsvp')}
					class="inline-block bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-10 py-4 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
				>
					→ Open RSVP Manager
				</button>
			</div>

			<!-- Features Grid -->
			<div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
				<!-- Feature 1 -->
				<div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
					<div class="text-5xl mb-4">👥</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-2">Manage Guests</h3>
					<p class="text-gray-600">
						Easily add, view, update, and delete guests from your event with a simple interface
					</p>
				</div>

				<!-- Feature 2 -->
				<div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
					<div class="text-5xl mb-4">✓</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-2">Track RSVPs</h3>
					<p class="text-gray-600">
						Monitor attendance status including pending, attending, and declined responses
					</p>
				</div>

				<!-- Feature 3 -->
				<div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
					<div class="text-5xl mb-4">📊</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-2">Filter & Analyze</h3>
					<p class="text-gray-600">
						View guests by their RSVP status and get insights into your guest responses
					</p>
				</div>
			</div>

			<!-- How It Works Section -->
			<div class="bg-white rounded-lg shadow-lg p-8 mb-12">
				<h3 class="text-2xl font-bold text-gray-900 mb-6">How It Works</h3>
				<div class="space-y-4">
					<div class="flex gap-4">
						<div class="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
							1
						</div>
						<div>
							<h4 class="font-semibold text-gray-900">Click "Open RSVP Manager"</h4>
							<p class="text-gray-600">Navigate to the guest management interface</p>
						</div>
					</div>
					<div class="flex gap-4">
						<div class="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
							2
						</div>
						<div>
							<h4 class="font-semibold text-gray-900">Add Guests</h4>
							<p class="text-gray-600">Click the "Add Guest" button and fill in their details</p>
						</div>
					</div>
					<div class="flex gap-4">
						<div class="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
							3
						</div>
						<div>
							<h4 class="font-semibold text-gray-900">Track Responses</h4>
							<p class="text-gray-600">Filter guests by their RSVP status (Pending, Attending, Declined)</p>
						</div>
					</div>
					<div class="flex gap-4">
						<div class="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
							4
						</div>
						<div>
							<h4 class="font-semibold text-gray-900">Manage Your List</h4>
							<p class="text-gray-600">Delete guests or update their information as needed</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Secondary CTA Button -->
			<div class="text-center">
				<button
					onclick={() => goto('/rsvp')}
					class="inline-block bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
				>
					Get Started →
				</button>
			</div>
		</div>
	</div>

	<!-- Footer -->
	<footer class="bg-white border-t border-gray-200 mt-20">
		<div class="container mx-auto px-6 py-8 text-center text-gray-600">
			<p>&copy; 2025 Event RSVP Manager. All rights reserved.</p>
		</div>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}
</style>
