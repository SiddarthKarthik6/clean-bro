// Constants
const ROOM_TYPES = [
    { id: "bedroom", name: "Bedroom", icon: "🛏️", basePrice: 299, deepPrice: 599, color: "#60A5FA", includes: ["Dusting", "Bed making", "Floor mopping", "Wardrobe exterior", "Fan cleaning"] },
    { id: "kitchen", name: "Kitchen", icon: "🍳", basePrice: 399, deepPrice: 899, color: "#FB923C", includes: ["Platform", "Sink", "Tiles", "Chimney exterior", "Appliances", "Floor"] },
    { id: "bathroom", name: "Bathroom", icon: "🚿", basePrice: 299, deepPrice: 599, color: "#06B6D4", includes: ["Toilet", "Sink", "Tiles", "Mirror", "Floor", "Exhaust fan"] },
    { id: "living-room", name: "Living Room", icon: "🛋️", basePrice: 399, deepPrice: 699, color: "#10B981", includes: ["Furniture dusting", "Floor", "Ceiling fans", "Windows", "Sofa vacuuming"] },
    { id: "balcony", name: "Balcony", icon: "🌿", basePrice: 199, deepPrice: 399, color: "#A78BFA", includes: ["Floor", "Railings", "Plants area", "Window grills"] },
    { id: "dining-room", name: "Dining Room", icon: "🍽️", basePrice: 299, deepPrice: 499, color: "#F472B6", includes: ["Table", "Chairs", "Floor", "Cabinet exterior"] },
    { id: "study", name: "Study Room", icon: "📚", basePrice: 299, deepPrice: 599, color: "#A8A29E", includes: ["Desk", "Shelves", "Floor", "Electronics dusting"] },
    { id: "utility", name: "Utility", icon: "🧺", basePrice: 249, deepPrice: 499, color: "#94A3B8", includes: ["Shelving", "Floor", "Cobweb removal", "Organization"] }
];

const ADD_ONS = [
    { id: "fan", name: "Ceiling fan deep clean", price: 99 },
    { id: "window", name: "Window cleaning", price: 149 },
    { id: "curtain", name: "Curtain dusting", price: 99 },
    { id: "ac", name: "AC filter cleaning", price: 149 },
    { id: "wardrobe", name: "Wardrobe interior cleaning", price: 299 },
    { id: "pest", name: "Pest control treatment", price: 399 }
];

const CHENNAI_LOCALITIES = [
    { name: "T. Nagar", type: "standard", surcharge: 0 },
    { name: "Anna Nagar", type: "standard", surcharge: 0 },
    { name: "Adyar", type: "standard", surcharge: 0 },
    { name: "Mylapore", type: "standard", surcharge: 0 },
    { name: "ECR", type: "premium", surcharge: 50 },
    { name: "Besant Nagar", type: "premium", surcharge: 50 },
    { name: "Boat Club", type: "premium", surcharge: 50 },
    { name: "Alwarpet", type: "premium", surcharge: 50 },
    { name: "OMR (Sholinganallur)", type: "extended", surcharge: 100 },
    { name: "Outer Ring Road", type: "extended", surcharge: 100 }
];

const FREQUENCIES = [
    { id: "one-time", name: "One-time", discount: 0 },
    { id: "weekly", name: "Weekly", discount: 0.1 },
    { id: "bi-weekly", name: "Bi-weekly", discount: 0.07 },
    { id: "monthly", name: "Monthly", discount: 0.05 }
];

const TIME_SLOTS = [
    "8:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM"
];

// App State
let state = {
    step: 1,
    selectedRooms: [],
    frequency: "one-time",
    date: new Date().toISOString().split('T')[0],
    timeSlot: TIME_SLOTS[0],
    address: { flatNo: "", floor: "", locality: CHENNAI_LOCALITIES[0].name, landmark: "" },
    contact: { name: "", phone: "", email: "" },
    totalPrice: 0,
    isBooked: false
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderServices();
    updateStepper();
    renderStep();
});

// UI Rendering Functions
function renderServices() {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = ROOM_TYPES.map(room => `
        <div class="group p-8 rounded-[2rem] border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 cursor-default" onclick="openRoomDetail('${room.id}')">
            <div class="text-5xl mb-6 transform group-hover:scale-110 transition-transform origin-left text-center">${room.icon}</div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">${room.name}</h3>
            <div class="space-y-4 mb-8">
                <div class="flex justify-between items-center text-sm">
                    <span class="text-gray-500">Standard</span>
                    <span class="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-full">₹${room.basePrice}</span>
                </div>
                <div class="flex justify-between items-center text-sm">
                    <span class="text-gray-500">Deep Clean</span>
                    <span class="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">₹${room.deepPrice}</span>
                </div>
            </div>
            <ul class="space-y-3 mb-8">
                ${room.includes.slice(0, 4).map(item => `
                    <li class="flex items-center gap-2 text-xs text-gray-500">
                        <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-green-500"></i>
                        ${item}
                    </li>
                `).join('')}
            </ul>
            <button class="w-full py-3 rounded-xl border-2 border-blue-600 text-blue-600 font-bold text-sm hover:bg-blue-600 hover:text-white transition-all">
                View Details
            </button>
        </div>
    `).join('');
    lucide.createIcons();
}

function updateStepper() {
    const stepper = document.getElementById('stepper');
    const progressBar = document.getElementById('progress-bar');

    stepper.innerHTML = [1, 2, 3, 4, 5, 6, 7].map(s => `
        <div class="flex flex-col items-center gap-2">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${state.step >= s ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-gray-200 text-gray-500"
        }">
                ${s}
            </div>
        </div>
    `).join('');

    const progress = ((state.step - 1) / 6) * 100;
    progressBar.style.width = `${progress}%`;
}

function renderStep() {
    const container = document.getElementById('booking-container');
    container.innerHTML = '';

    switch (state.step) {
        case 1: renderStep1(container); break;
        case 2: renderStep2(container); break;
        case 3: renderStep3(container); break;
        case 4: renderStep4(container); break;
        case 5: renderStep5(container); break;
        case 6: renderStep6(container); break;
        case 7: renderStep7(container); break;
        case 8: renderSuccess(container); break;
    }
    lucide.createIcons();
}

// Step Renderers
function renderStep1(container) {
    container.innerHTML = `
        <div class="space-y-6">
            <div class="text-center mb-10">
                <h2 class="text-3xl font-bold text-gray-900">Select Your Rooms</h2>
                <p class="text-gray-500 mt-2">Pick one or more rooms you want us to clean.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${ROOM_TYPES.map(room => {
        const isSelected = state.selectedRooms.some(r => r.id === room.id);
        return `
                        <div onclick="toggleRoom('${room.id}')" class="relative cursor-pointer rounded-2xl p-6 border-2 transition-all ${isSelected ? "border-blue-600 bg-blue-50/50" : "border-gray-100 bg-white hover:border-blue-200"
            }">
                            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4" style="background-color: ${room.color}20">
                                ${room.icon}
                            </div>
                            <h3 class="font-bold text-gray-900 mb-1">${room.name}</h3>
                            <p class="text-sm text-gray-500 mb-4">Starts at ₹${room.basePrice}</p>
                            ${isSelected ? '<div class="absolute top-4 right-4 bg-blue-600 rounded-full p-1"><i data-lucide="check" class="w-3 h-3 text-white"></i></div>' : ''}
                        </div>
                    `;
    }).join('')}
            </div>
            <div class="mt-8 flex items-center justify-between bg-gray-900 p-6 rounded-2xl text-white">
                <div>
                    <p class="text-xs opacity-70">Selected Rooms</p>
                    <p class="text-lg font-bold">${state.selectedRooms.length} Rooms</p>
                </div>
                <button onclick="nextStep()" ${state.selectedRooms.length === 0 ? 'disabled' : ''} class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white px-8 py-3 rounded-xl font-bold transition-colors">
                    Next: Cleaning Type
                </button>
            </div>
        </div>
    `;
}

function renderStep2(container) {
    container.innerHTML = `
        <div class="space-y-10">
            <div class="text-center">
                <h2 class="text-3xl font-bold text-gray-900">Customize Cleaning</h2>
                <p class="text-gray-500 mt-2">Choose between standard or deep cleaning for each room.</p>
            </div>
            <div class="space-y-6">
                ${state.selectedRooms.map(sr => {
        const room = ROOM_TYPES.find(r => r.id === sr.id);
        return `
                        <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-10 h-10 rounded-lg flex items-center justify-center text-xl" style="background-color: ${room.color}20">${room.icon}</div>
                                <h3 class="text-xl font-bold text-gray-900">${room.name}</h3>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <p class="text-[10px] font-bold uppercase text-gray-400 mb-3 tracking-widest">Type</p>
                                    <div class="flex gap-2">
                                        <button onclick="updateRoomType('${sr.id}', 'standard')" class="flex-1 p-3 rounded-xl border-2 transition-all ${sr.type === 'standard' ? 'border-blue-600 bg-blue-50' : 'border-gray-50'}">
                                            <div class="font-bold text-sm">Standard</div>
                                            <div class="text-xs text-gray-500">₹${room.basePrice}</div>
                                        </button>
                                        <button onclick="updateRoomType('${sr.id}', 'deep')" class="flex-1 p-3 rounded-xl border-2 transition-all ${sr.type === 'deep' ? 'border-blue-600 bg-blue-50' : 'border-gray-50'}">
                                            <div class="font-bold text-sm">Deep</div>
                                            <div class="text-xs text-gray-500">₹${room.deepPrice}</div>
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold uppercase text-gray-400 mb-3 tracking-widest">Add-ons</p>
                                    <div class="space-y-1">
                                        ${ADD_ONS.slice(0, 3).map(addon => `
                                            <label class="flex items-center justify-between p-2 rounded-lg border border-gray-50 cursor-pointer hover:bg-gray-50">
                                                <div class="flex items-center gap-2">
                                                    <input type="checkbox" ${sr.addOns.includes(addon.id) ? 'checked' : ''} onchange="toggleAddOn('${sr.id}', '${addon.id}')" class="rounded text-blue-600">
                                                    <span class="text-xs font-medium">${addon.name}</span>
                                                </div>
                                                <span class="text-[10px] font-bold text-gray-400">+₹${addon.price}</span>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
    }).join('')}
            </div>
            <div class="flex justify-between pt-6">
                <button onclick="prevStep()" class="text-gray-500 font-bold">Back</button>
                <button onclick="nextStep()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg shadow-blue-200">Next: Frequency</button>
            </div>
        </div>
    `;
}

function renderStep3(container) {
    container.innerHTML = `
        <div class="space-y-10 text-center">
            <div>
                <h2 class="text-3xl font-bold text-gray-900">How often?</h2>
                <p class="text-gray-500 mt-2">Choose a plan that fits your schedule.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                ${FREQUENCIES.map(f => `
                    <div onclick="updateFrequency('${f.id}')" class="p-6 rounded-2xl border-2 transition-all cursor-pointer ${state.frequency === f.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 bg-white'}">
                        <div class="font-bold text-lg">${f.name}</div>
                        <div class="text-sm text-green-600 font-bold">${f.discount > 0 ? `SAVE ${f.discount * 100}%` : 'Standard Price'}</div>
                    </div>
                `).join('')}
            </div>
            <div class="flex justify-between pt-10">
                <button onclick="prevStep()" class="text-gray-500 font-bold">Back</button>
                <button onclick="nextStep()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold">Next: Date & Time</button>
            </div>
        </div>
    `;
}

function renderStep4(container) {
    container.innerHTML = `
        <div class="space-y-10">
            <div class="text-center">
                <h2 class="text-3xl font-bold text-gray-900">Pick a Slot</h2>
                <p class="text-gray-500 mt-2">When should we come over?</p>
            </div>
            <div class="space-y-8 max-w-md mx-auto">
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-2">Service Date</label>
                    <input type="date" value="${state.date}" onchange="state.date = this.value" class="w-full p-4 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none">
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-2">Available Time Slots</label>
                    <div class="grid grid-cols-1 gap-2">
                        ${TIME_SLOTS.map(slot => `
                            <button onclick="updateTimeSlot('${slot}')" class="p-4 rounded-xl border-2 text-left transition-all ${state.timeSlot === slot ? 'border-blue-600 bg-blue-50' : 'border-gray-100'}">
                                <span class="font-bold">${slot}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="flex justify-between pt-10">
                <button onclick="prevStep()" class="text-gray-500 font-bold">Back</button>
                <button onclick="nextStep()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold">Next: Address</button>
            </div>
        </div>
    `;
}

function renderStep5(container) {
    container.innerHTML = `
        <div class="space-y-10">
            <div class="text-center">
                <h2 class="text-3xl font-bold text-gray-900">Where in Chennai?</h2>
                <p class="text-gray-500 mt-2">Tell us your location details.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="col-span-2">
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Locality</label>
                    <select onchange="updateLocality(this.value)" class="w-full p-4 rounded-xl border border-gray-200 outline-none">
                        ${CHENNAI_LOCALITIES.map(l => `<option value="${l.name}" ${state.address.locality === l.name ? 'selected' : ''}>${l.name} (${l.surcharge === 0 ? 'Free' : '+₹' + l.surcharge})</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">House/Flat No</label>
                    <input type="text" value="${state.address.flatNo}" oninput="state.address.flatNo = this.value" class="w-full p-4 rounded-xl border border-gray-200 outline-none" placeholder="e.g. 402, Sai Enclave">
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Floor</label>
                    <input type="text" value="${state.address.floor}" oninput="state.address.floor = this.value" class="w-full p-4 rounded-xl border border-gray-200 outline-none" placeholder="e.g. 4th Floor">
                </div>
                <div class="col-span-2">
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Landmark</label>
                    <input type="text" value="${state.address.landmark}" oninput="state.address.landmark = this.value" class="w-full p-4 rounded-xl border border-gray-200 outline-none" placeholder="e.g. Near Apollo Hospital">
                </div>
            </div>
            <div class="flex justify-between pt-10">
                <button onclick="prevStep()" class="text-gray-500 font-bold">Back</button>
                <button onclick="nextStep()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold">Next: Contact</button>
            </div>
        </div>
    `;
}

function renderStep6(container) {
    container.innerHTML = `
        <div class="space-y-10">
            <div class="text-center">
                <h2 class="text-3xl font-bold text-gray-900">Your Details</h2>
                <p class="text-gray-500 mt-2">How can we reach you?</p>
            </div>
            <div class="max-w-md mx-auto space-y-4">
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Full Name</label>
                    <input type="text" value="${state.contact.name}" oninput="state.contact.name = this.value" class="w-full p-4 rounded-xl border border-gray-200 outline-none" placeholder="John Doe">
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Phone Number</label>
                    <div class="flex">
                        <span class="p-4 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-gray-500">+91</span>
                        <input type="tel" value="${state.contact.phone}" oninput="state.contact.phone = this.value" class="flex-1 p-4 border border-gray-200 rounded-r-xl outline-none" placeholder="9876543210">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-1">Email (Optional)</label>
                    <input type="email" value="${state.contact.email}" oninput="state.contact.email = this.value" class="w-full p-4 rounded-xl border border-gray-200 outline-none" placeholder="john@example.com">
                </div>
            </div>
            <div class="flex justify-between pt-10">
                <button onclick="prevStep()" class="text-gray-500 font-bold">Back</button>
                <button onclick="nextStep()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold">Review Booking</button>
            </div>
        </div>
    `;
}

function renderStep7(container) {
    calculateTotal();
    container.innerHTML = `
        <div class="space-y-10 pb-10">
            <div class="text-center">
                <h2 class="text-3xl font-bold text-gray-900">Review Booking</h2>
                <p class="text-gray-500 mt-2">Almost there! Check your order.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-6">
                    <div class="bg-gray-50 p-6 rounded-2xl">
                        <h4 class="text-sm font-bold text-gray-400 uppercase mb-4">Service Details</h4>
                        <div class="space-y-3">
                            ${state.selectedRooms.map(sr => {
        const room = ROOM_TYPES.find(r => r.id === sr.id);
        return `<div class="flex justify-between font-medium"><span>${room.icon} ${room.name} (${sr.type})</span><span>₹${sr.type === 'standard' ? room.basePrice : room.deepPrice}</span></div>`;
    }).join('')}
                        </div>
                    </div>
                    <div class="bg-gray-50 p-6 rounded-2xl">
                        <h4 class="text-sm font-bold text-gray-400 uppercase mb-4">Logistic Details</h4>
                        <p class="text-sm"><strong>Date:</strong> ${state.date}</p>
                        <p class="text-sm"><strong>Slot:</strong> ${state.timeSlot}</p>
                        <p class="text-sm"><strong>Address:</strong> ${state.address.flatNo}, ${state.address.locality}</p>
                    </div>
                </div>
                <div class="bg-gray-900 text-white p-8 rounded-[2rem] shadow-2xl">
                    <h3 class="text-2xl font-bold mb-6">Total: ₹${state.totalPrice}</h3>
                    <div class="space-y-4 mb-8 text-sm text-gray-400">
                        <div class="flex justify-between"><span>Base Price</span><span>₹${state.totalPrice}</span></div>
                        <div class="flex justify-between"><span>Surcharge</span><span>₹0</span></div>
                        <div class="flex justify-between text-white font-bold pt-4 border-t border-white/10"><span>Final Amount</span><span class="text-blue-400 text-lg">₹${state.totalPrice}</span></div>
                    </div>
                    <button onclick="confirmBooking()" class="w-full bg-blue-600 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-900/40">Confirm Booking</button>
                </div>
            </div>
            <button onclick="prevStep()" class="text-gray-500 font-bold block mx-auto">Back to Details</button>
        </div>
    `;
}

function renderSuccess(container) {
    container.innerHTML = `
        <div class="text-center py-20">
            <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <i data-lucide="check-circle" class="w-12 h-12"></i>
            </div>
            <h2 class="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p class="text-gray-500 mb-8 max-w-sm mx-auto">We've received your request. Our team will contact you shortly to confirm the details.</p>
            <button onclick="location.reload()" class="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg">Done</button>
        </div>
    `;
}

// State Management Functions
function toggleRoom(roomId) {
    const index = state.selectedRooms.findIndex(r => r.id === roomId);
    if (index === -1) {
        state.selectedRooms.push({ id: roomId, type: "standard", addOns: [] });
    } else {
        state.selectedRooms.splice(index, 1);
    }
    renderStep();
}

function updateRoomType(roomId, type) {
    const room = state.selectedRooms.find(r => r.id === roomId);
    if (room) {
        room.type = type;
        renderStep();
    }
}

function toggleAddOn(roomId, addonId) {
    const room = state.selectedRooms.find(r => r.id === roomId);
    if (room) {
        const index = room.addOns.indexOf(addonId);
        if (index === -1) room.addOns.push(addonId);
        else room.addOns.splice(index, 1);
        renderStep();
    }
}

function updateFrequency(fid) {
    state.frequency = fid;
    renderStep();
}

function updateTimeSlot(slot) {
    state.timeSlot = slot;
    renderStep();
}

function updateLocality(val) {
    state.address.locality = val;
    renderStep();
}

function calculateTotal() {
    let total = 0;
    state.selectedRooms.forEach(sr => {
        const room = ROOM_TYPES.find(r => r.id === sr.id);
        total += (sr.type === 'standard' ? room.basePrice : room.deepPrice);
        sr.addOns.forEach(aid => {
            const addon = ADD_ONS.find(a => a.id === aid);
            total += addon.price;
        });
    });

    const freq = FREQUENCIES.find(f => f.id === state.frequency);
    total = total * (1 - freq.discount);

    const loc = CHENNAI_LOCALITIES.find(l => l.name === state.address.locality);
    total += loc.surcharge;

    state.totalPrice = Math.round(total);
}

// Navigation Functions
function nextStep() {
    if (state.step < 7) {
        state.step++;
        updateStepper();
        renderStep();
        scrollToBooking();
    }
}

function prevStep() {
    if (state.step > 1) {
        state.step--;
        updateStepper();
        renderStep();
    }
}

function confirmBooking() {
    state.isBooked = true;
    state.step = 8;
    updateStepper();
    renderStep();
}

function scrollToBooking() {
    document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Modal Functions
function openRoomDetail(roomId) {
    const room = ROOM_TYPES.find(r => r.id === roomId);
    const modal = document.getElementById('room-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <div class="p-8">
            <div class="flex justify-between items-start mb-6">
                <div class="flex items-center gap-4">
                    <div class="text-4xl">${room.icon}</div>
                    <h2 class="text-3xl font-bold">${room.name}</h2>
                </div>
                <button onclick="closeModal()" class="p-2 hover:bg-gray-100 rounded-full"><i data-lucide="x" class="w-6 h-6"></i></button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h4 class="font-bold text-gray-900 mb-4">What's Included</h4>
                    <ul class="space-y-3">
                        ${room.includes.map(item => `<li class="flex items-center gap-3 text-gray-600"><i data-lucide="check" class="w-4 h-4 text-green-500"></i> ${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="bg-blue-50 p-6 rounded-2xl">
                    <h4 class="font-bold text-blue-900 mb-4">Pricing</h4>
                    <div class="flex justify-between items-center mb-2"><span>Standard</span><span class="font-bold">₹${room.basePrice}</span></div>
                    <div class="flex justify-between items-center"><span>Deep Clean</span><span class="font-bold">₹${room.deepPrice}</span></div>
                    <button onclick="toggleRoom('${room.id}'); closeModal(); scrollToBooking();" class="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold">Select This Room</button>
                </div>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    lucide.createIcons();
}

function closeModal() {
    document.getElementById('room-modal').classList.add('hidden');
}
