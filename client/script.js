/**
 * FanVoyage Client Script
 * Pure Vanilla JavaScript
 */

// State management
let state = {
    currentPage: 'home',
    events: [],
    bookings: [],
    liveMatches: [],
    selectedEvent: null
};

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    init();
});

async function init() {
    setupEventListeners();
    await loadInitialData();
    setInterval(refreshLiveData, 10000); // Auto-refresh live data every 10s
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
        });
    });

    // Booking Form
    document.getElementById('booking-form').addEventListener('submit', handleBookingSubmit);
}

async function loadInitialData() {
    showLoading();
    try {
        await Promise.all([
            fetchEvents(),
            fetchLiveMatches(),
            fetchBookings()
        ]);
        renderHome();
    } catch (error) {
        console.error('Initialization error:', error);
    } finally {
        hideLoading();
    }
}

// Navigation Logic
window.showPage = function(pageId) {
    state.currentPage = pageId;
    
    // Update Nav UI
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active', 'text-orange-600');
            link.classList.remove('text-gray-500');
        } else {
            link.classList.remove('active', 'text-orange-600');
            link.classList.add('text-gray-500');
        }
    });

    // Show/Hide Sections
    const sections = ['home-page', 'events-page', 'bookings-page'];
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (id === `${pageId}-page`) {
            el.classList.remove('hidden');
            renderPage(pageId);
        } else {
            el.classList.add('hidden');
        }
    });
};

function renderPage(pageId) {
    switch (pageId) {
        case 'home': renderHome(); break;
        case 'events': renderEvents(); break;
        case 'bookings': renderBookings(); break;
    }
    // Refresh icons
    if (window.lucide) window.lucide.createIcons();
}

// Data Fetching
async function fetchEvents() {
    const res = await fetch('/api/events');
    state.events = await res.json();
}

async function fetchLiveMatches() {
    const res = await fetch('/api/live');
    state.liveMatches = await res.json();
    renderLiveMatches();
}

async function fetchBookings() {
    const res = await fetch('/api/bookings');
    state.bookings = await res.json();
    if (state.currentPage === 'bookings') renderBookings();
}

async function refreshLiveData() {
    try {
        const res = await fetch('/api/live');
        state.liveMatches = await res.json();
        renderLiveMatches();
    } catch (e) {
        console.warn('Silent live refresh failed');
    }
}

// Rendering Logic
function renderHome() {
    renderLiveMatches();
}

function renderLiveMatches() {
    const grid = document.getElementById('live-matches-grid');
    if (!grid) return;

    grid.innerHTML = state.liveMatches.map(match => `
        <div class="live-card">
            <div class="flex justify-between items-start mb-2">
                <span class="text-xs font-bold uppercase tracking-wider text-gray-400">${match.sport}</span>
                <span class="text-xs font-medium text-red-600">${match.status}</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900">${match.teams}</h3>
            <div class="text-2xl font-black text-orange-600 my-2">${match.score}</div>
            <p class="text-sm text-gray-500">${match.stats}</p>
        </div>
    `).join('');
}

function renderEvents() {
    const grid = document.getElementById('events-grid');
    grid.innerHTML = state.events.map(event => `
        <div class="event-card flex flex-col h-full">
            <div class="h-48 bg-gray-100 overflow-hidden relative">
                <img src="https://picsum.photos/seed/${event.id}/400/300" class="w-full h-full object-cover" alt="${event.title}">
                <div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">${event.sport}</div>
            </div>
            <div class="p-6 flex-grow flex flex-col justify-between">
                <div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">${event.title}</h3>
                    <div class="space-y-2 mb-6">
                        <div class="flex items-center gap-2 text-gray-500 text-sm">
                            <i data-lucide="map-pin" class="w-4 h-4"></i> ${event.location}
                        </div>
                        <div class="flex items-center gap-2 text-gray-500 text-sm">
                            <i data-lucide="calendar" class="w-4 h-4"></i> ${new Date(event.date).toLocaleDateString()}
                        </div>
                    </div>
                </div>
                <div class="space-y-4">
                    <div id="hotels-${event.id}" class="hidden animate-fadeIn"></div>
                    <div class="flex gap-2">
                        <button onclick="openBookingModal(${event.id})" class="flex-grow btn-primary">Book Now</button>
                        <button onclick="toggleHotels(${event.id}, '${event.location}')" class="btn-outline">
                            <i data-lucide="building"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
}

function renderBookings() {
    const list = document.getElementById('bookings-list');
    if (state.bookings.length === 0) {
        list.innerHTML = `
            <div class="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <i data-lucide="ticket" class="w-12 h-12 text-gray-300 mx-auto mb-4"></i>
                <p class="text-gray-500">No bookings yet. Start exploring events!</p>
                <button onclick="showPage('events')" class="mt-4 text-orange-600 font-bold hover:underline">Browse Events</button>
            </div>
        `;
    } else {
        list.innerHTML = state.bookings.map(booking => `
            <div class="booking-card animate-fadeIn">
                <div class="flex-grow">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="text-xs font-bold uppercase tracking-wider text-orange-600">Confirmed</span>
                        <span class="text-xs text-gray-400">Order ID: #FV-${booking.id}00${booking.id}</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900">${booking.event_title}</h3>
                    <div class="flex flex-wrap gap-4 mt-2">
                        <span class="flex items-center gap-1.5 text-sm text-gray-500"><i data-lucide="calendar" class="w-4 h-4"></i> ${new Date(booking.date).toLocaleDateString()}</span>
                        <span class="flex items-center gap-1.5 text-sm text-gray-500"><i data-lucide="map-pin" class="w-4 h-4"></i> ${booking.location}</span>
                        <span class="flex items-center gap-1.5 text-sm text-gray-500"><i data-lucide="users" class="w-4 h-4"></i> ${booking.seats} Seats</span>
                    </div>
                </div>
                <div class="text-right">
                    <p class="text-sm text-gray-400">Total Paid</p>
                    <p class="text-2xl font-black text-gray-900">$${booking.total_price}</p>
                    <button class="text-sm font-bold text-gray-400 hover:text-gray-900 mt-2 transition">Download Ticket</button>
                </div>
            </div>
        `).join('');
    }
    if (window.lucide) window.lucide.createIcons();
}

// Hotel Integration
window.toggleHotels = async function(eventId, location) {
    const container = document.getElementById(`hotels-${eventId}`);
    if (!container.classList.contains('hidden')) {
        container.classList.add('hidden');
        return;
    }

    container.innerHTML = `<div class="p-4 text-center text-sm text-gray-500 animate-pulse">Searching for hotels...</div>`;
    container.classList.remove('hidden');

    try {
        const res = await fetch(`/api/hotels?location=${encodeURIComponent(location)}`);
        const hotels = await res.json();
        
        container.innerHTML = `
            <div class="bg-orange-50/50 rounded-xl p-4 mt-2 border border-orange-100">
                <h4 class="text-xs font-bold text-orange-800 uppercase tracking-widest mb-3">Nearby Stay Options</h4>
                <div class="space-y-3">
                    ${hotels.map(h => `
                        <div class="flex justify-between items-center text-sm">
                            <div>
                                <p class="font-bold text-gray-900">${h.name}</p>
                                <p class="text-xs text-gray-500">Rating: ${h.rating} ★</p>
                            </div>
                            <div class="text-right">
                                <p class="font-bold text-gray-900">$${h.price}/night</p>
                                <p class="text-xs text-green-600">${h.availability}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } catch (e) {
        container.innerHTML = `<div class="p-4 text-center text-xs text-red-500">Failed to load hotels</div>`;
    }
};

// Booking Modal Logic
window.openBookingModal = function(eventId) {
    const event = state.events.find(e => e.id === eventId);
    if (!event) return;

    state.selectedEvent = event;
    const modal = document.getElementById('booking-modal');
    const details = document.getElementById('modal-event-details');
    const eventIdInput = document.getElementById('event-id');
    const seatsInput = document.getElementById('seats');

    eventIdInput.value = eventId;
    seatsInput.value = 1;

    details.innerHTML = `
        <h4 class="font-bold text-gray-900">${event.title}</h4>
        <div class="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <i data-lucide="map-pin" class="w-3 h-3"></i> ${event.location}
        </div>
        <p class="text-xs text-orange-600 font-bold mt-2">$100.00 per seat</p>
    `;

    updatePrice();
    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
};

window.closeModal = function() {
    document.getElementById('booking-modal').classList.add('hidden');
    state.selectedEvent = null;
};

window.updateSeats = function(delta) {
    const input = document.getElementById('seats');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    if (val > 10) val = 10;
    input.value = val;
    updatePrice();
};

function updatePrice() {
    const seats = parseInt(document.getElementById('seats').value);
    const totalPrice = seats * 100; // Base price $100
    document.getElementById('total-price-display').innerText = `$${totalPrice}`;
}

async function handleBookingSubmit(e) {
    e.preventDefault();
    const eventId = parseInt(document.getElementById('event-id').value);
    const seats = parseInt(document.getElementById('seats').value);
    const totalPrice = seats * 100;

    const data = {
        event_id: eventId,
        user_id: 1, // Default demo user
        seats: seats,
        total_price: totalPrice
    };

    try {
        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            closeModal();
            alert('Booking confirmed! Check your tickets in the My Bookings tab.');
            await fetchBookings();
            showPage('bookings');
        } else {
            alert('Error creating booking. Please try again.');
        }
    } catch (e) {
        console.error('Booking error:', e);
        alert('Connection error. Please check your server.');
    }
}

// Helpers
function showLoading() {
    // Basic loading state (can be expanded)
}

function hideLoading() {
    // Basic loading state (can be expanded)
}
