<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import GuestModal from '$lib/components/GuestModal.svelte';
	import type { PageData, ActionData } from './$types';

	export let data: PageData;
	let actionData: ActionData;

	let isModalOpen = false;
	let selectedStatus = '';
	let isSubmitting = false;

	// Computed: Filter guests based on selected status
	$: filteredGuests = selectedStatus
		? data.guests.filter((g) => g.status === selectedStatus)
		: data.guests;

	// Count guests by status
	$: stats = {
		total: data.guests.length,
		pending: data.guests.filter((g) => g.status === 'pending').length,
		attending: data.guests.filter((g) => g.status === 'attending').length,
		declined: data.guests.filter((g) => g.status === 'declined').length
	};

	function openModal() {
		isModalOpen = true;
	}

	function closeModal() {
		isModalOpen = false;
	}

	function goHome() {
		goto('/');
	}
</script>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<header class="bg-white shadow-sm border-b border-gray-200">
		<div class="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
			<div class="flex items-center gap-3">
				<button
					type="button"
					onclick={goHome}
					class="text-2xl hover:opacity-80 transition-opacity"
					aria-label="Go to home page"
				>
					📋
				</button>
				<div>
					<h1 class="text-2xl font-bold text-gray-900">Event RSVP Manager</h1>
					<p class="text-sm text-gray-600">Manage your guest list efficiently</p>
				</div>
			</div>
			<button
				type="button"
				onclick={goHome}
				class="text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded hover:bg-gray-100"
			>
				← Back Home
			</button>
		</div>
	</header>

	<!-- Main Content -->
	<div class="container mx-auto px-6 py-8 max-w-7xl">
		<!-- Statistics Cards -->
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
			<!-- Total Guests Card -->
			<div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
				<p class="text-gray-600 text-sm font-medium mb-1">Total Guests</p>
				<p class="text-3xl font-bold text-gray-900">{stats.total}</p>
			</div>

			<!-- Pending Card -->
			<div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
				<p class="text-gray-600 text-sm font-medium mb-1">Pending</p>
				<p class="text-3xl font-bold text-yellow-600">{stats.pending}</p>
			</div>

			<!-- Attending Card -->
			<div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
				<p class="text-gray-600 text-sm font-medium mb-1">Attending</p>
				<p class="text-3xl font-bold text-green-600">{stats.attending}</p>
			</div>

			<!-- Declined Card -->
			<div class="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
				<p class="text-gray-600 text-sm font-medium mb-1">Declined</p>
				<p class="text-3xl font-bold text-red-600">{stats.declined}</p>
			</div>
		</div>

		<!-- Actions Section -->
		<div class="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
			<!-- Add Guest Button -->
			<button
				type="button"
				onclick={openModal}
				class="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow hover:shadow-lg"
			>
				+ Add Guest
			</button>

			<!-- Filter Buttons -->
			<div class="flex gap-2 flex-wrap">
				<button
					type="button"
					onclick={() => (selectedStatus = '')}
					class={`px-4 py-2 rounded-lg font-medium transition-colors ${
						selectedStatus === ''
							? 'bg-blue-600 text-white shadow'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					All ({stats.total})
				</button>
				<button
					type="button"
					onclick={() => (selectedStatus = 'pending')}
					class={`px-4 py-2 rounded-lg font-medium transition-colors ${
						selectedStatus === 'pending'
							? 'bg-yellow-600 text-white shadow'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					Pending ({stats.pending})
				</button>
				<button
					type="button"
					onclick={() => (selectedStatus = 'attending')}
					class={`px-4 py-2 rounded-lg font-medium transition-colors ${
						selectedStatus === 'attending'
							? 'bg-green-600 text-white shadow'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					Attending ({stats.attending})
				</button>
				<button
					type="button"
					onclick={() => (selectedStatus = 'declined')}
					class={`px-4 py-2 rounded-lg font-medium transition-colors ${
						selectedStatus === 'declined'
							? 'bg-red-600 text-white shadow'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					Declined ({stats.declined})
				</button>
			</div>
		</div>

		<!-- Guests Table/List -->
		<div class="bg-white rounded-lg shadow-lg overflow-hidden">
			{#if filteredGuests.length === 0}
				<!-- Empty State -->
				<div class="p-12 text-center">
					<div class="text-4xl mb-4">📭</div>
					<h3 class="text-xl font-semibold text-gray-900 mb-2">No Guests Found</h3>
					<p class="text-gray-600 mb-6">
						{selectedStatus
							? `No guests with status "${selectedStatus}" yet`
							: 'No guests added yet. Click "Add Guest" to get started!'}
					</p>
					{#if selectedStatus}
						<button
							type="button"
							onclick={() => (selectedStatus = '')}
							class="text-blue-600 hover:text-blue-700 font-medium"
						>
							← View all guests
						</button>
					{/if}
				</div>
			{:else}
				<!-- Guests Table -->
				<div class="overflow-x-auto">
					<table class="w-full">
						<thead class="bg-gray-100 border-b border-gray-200">
							<tr>
								<th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">
									Name
								</th>
								<th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">
									Email
								</th>
								<th class="hidden sm:table-cell px-6 py-3 text-left text-sm font-semibold text-gray-700">
									Phone
								</th>
								<th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">
									Status
								</th>
								<th class="px-6 py-3 text-center text-sm font-semibold text-gray-700">
									Actions
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-200">
							{#each filteredGuests as guest (guest.id)}
								<tr class="hover:bg-gray-50 transition-colors">
									<!-- Name -->
									<td class="px-6 py-4 text-gray-900 font-medium">
										{guest.name}
									</td>

									<!-- Email -->
									<td class="px-6 py-4 text-gray-600 text-sm">
										{guest.email}
									</td>

									<!-- Phone (Hidden on Mobile) -->
									<td class="hidden sm:table-cell px-6 py-4 text-gray-600 text-sm">
										{guest.phone || '-'}
									</td>

									<!-- Status Badge -->
									<td class="px-6 py-4">
										<span
											class={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
												guest.status === 'attending'
													? 'bg-green-100 text-green-800'
													: guest.status === 'declined'
														? 'bg-red-100 text-red-800'
														: 'bg-yellow-100 text-yellow-800'
											}`}
										>
											{guest.status === 'attending'
												? '✓ Attending'
												: guest.status === 'declined'
													? '✗ Declined'
													: '? Pending'}
										</span>
									</td>

									<!-- Delete Button -->
									<td class="px-6 py-4 text-center">
										<form
                      	action="?/deleteGuest"
                      	method="POST"
                      	use:enhance={({ formElement }) => {
                      		isSubmitting = true;
                      		return async ({ update }) => {
                      			await update();
                      			isSubmitting = false;
                      		};
                      	}}
                      	onsubmit={(e) => {
                      		if (!confirm('Are you sure you want to delete this guest?')) {
                      			e.preventDefault();
                      		}
                      	}}
                      >
                      	<input type="hidden" name="id" value={guest.id} />
                      	<button
                      		type="submit"
                      		disabled={isSubmitting}
                      		class="text-red-600 hover:text-red-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      	>
                      		Delete
                      	</button>
                      </form>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		</div>

		<!-- Results Summary -->
		{#if filteredGuests.length > 0}
			<div class="mt-4 text-sm text-gray-600 text-center">
				Showing <span class="font-semibold text-gray-900">{filteredGuests.length}</span>
				of <span class="font-semibold text-gray-900">{stats.total}</span>
				guests
				{#if selectedStatus}
					with status <span class="font-semibold text-gray-900">"{selectedStatus}"</span>
				{/if}
			</div>
		{/if}
	</div>
</div>

<!-- Guest Modal Component -->
<GuestModal {isModalOpen} title="Add New Guest" onclose={closeModal} />
