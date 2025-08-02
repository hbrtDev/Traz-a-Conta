let people = [];
let items = [];
let nextId = 1;
let nextItemId = 1;

function goToConfig() {
    const configContainer = document.getElementById('configuration--container');
    const introContainer = document.getElementById('intro--container');
    const peopleScreen = document.getElementById('add-people--container');
    const confirmationScreen = document.getElementById('confirmation--container');
    const itemsScreen = document.getElementById('items--container');

    configContainer.classList.remove('hidden');
    introContainer.classList.add('hidden');

    peopleScreen.classList.remove('hidden');
    confirmationScreen.classList.add('hidden');
    itemsScreen.classList.add('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
        document.getElementById('person-name').focus();
    }, 300);
}


function addPerson() {
    const nameInput = document.getElementById('person-name');
    const name = nameInput.value.trim();

    if (name === '') {
        showError('Por favor, digite um nome');
        nameInput.focus();
        return;
    }

    if (name.length < 2) {
        showError('Nome deve ter pelo menos 2 caracteres');
        nameInput.focus();
        return;
    }

    if (people.some(person => person.name.toLowerCase() === name.toLowerCase())) {
        showError('Esta pessoa já foi adicionada');
        nameInput.focus();
        return;
    }

    const person = {
        id: nextId++,
        name: name,
        items: []
    };

    people.push(person);
    nameInput.value = '';
    nameInput.focus();

    updatePeopleList();
    updateActionButtons();
}

function removePerson(id) {
    people = people.filter(person => person.id !== id);
    updatePeopleList();
    updateActionButtons();
}

function updatePeopleList() {
    const peopleList = document.getElementById('people-list');
    const peopleCount = document.getElementById('people-count');

    peopleCount.textContent = `${people.length} ${people.length === 1 ? 'pessoa' : 'pessoas'}`;

    if (people.length === 0) {
        peopleList.innerHTML = `
                    <div class="empty-state rounded-xl p-8 text-center">
                        <svg class="w-12 h-12 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                        <p class="text-gray-400 text-lg">Nenhuma pessoa adicionada</p>
                        <p class="text-gray-600 text-sm mt-1">Comece adicionando os nomes acima</p>
                    </div>
                `;
        return;
    }

    peopleList.innerHTML = people.map(person => `
                <div class="person-card rounded-xl p-4 card-hover">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <span class="text-white font-semibold text-sm">${person.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div>
                                <p class="font-medium text-white">${person.name}</p>
                                <p class="text-sm text-gray-500">Pronto para dividir</p>
                            </div>
                        </div>
                        <button 
                            onclick="removePerson(${person.id})" 
                            class="remove-btn w-8 h-8 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-full flex items-center justify-center transition-all duration-200"
                            title="Remover ${person.name}">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');
}

function updateActionButtons() {
    const actionButtons = document.getElementById('action-buttons');
    if (people.length > 0) {
        actionButtons.classList.remove('hidden');
        actionButtons.classList.add('flex');
    } else {
        actionButtons.classList.add('hidden');
        actionButtons.classList.remove('flex');
    }
}

function clearAllPeople() {
    if (people.length === 0) return;

    if (confirm(`Remover todas as ${people.length} pessoas da lista?`)) {
        people = [];
        updatePeopleList();
        updateActionButtons();
        document.getElementById('person-name').focus();
    }
}

function proceedToItems() {
    if (people.length === 0) {
        showError('Adicione pelo menos uma pessoa');
        return;
    }

    showConfirmation();
}

function showConfirmation() {
    const configContainer = document.getElementById('configuration--container');
    const confirmationContainer = document.getElementById('confirmation--container');

    configContainer.classList.add('hidden');
    confirmationContainer.classList.remove('hidden');

    // Atualizar conteúdo da confirmação
    const title = document.getElementById('confirmation-title');
    const list = document.getElementById('confirmation-list');

    title.textContent = `${people.length} ${people.length === 1 ? 'pessoa adicionada' : 'pessoas adicionadas'}`;

    list.innerHTML = people.map(person => `
                <div class="bg-gray-800 rounded-lg p-3 text-center">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span class="text-white font-semibold text-xs">${person.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <p class="text-white text-sm font-medium">${person.name}</p>
                </div>
            `).join('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackToPeople() {
    const configContainer = document.getElementById('configuration--container');
    const confirmationContainer = document.getElementById('confirmation--container');

    confirmationContainer.classList.add('hidden');
    configContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToItems() {
    const confirmationContainer = document.getElementById('confirmation--container');
    const itemsContainer = document.getElementById('items--container');

    confirmationContainer.classList.add('hidden');
    itemsContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
        document.getElementById('item-name').focus();
    }, 300);
}

function addItem() {
    const nameInput = document.getElementById('item-name');
    const priceInput = document.getElementById('item-price');
    const quantityInput = document.getElementById('item-quantity');

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const quantity = parseInt(quantityInput.value) || 1;

    if (name === '') {
        showError('Digite o nome do item');
        nameInput.focus();
        return;
    }

    if (!price || price <= 0) {
        showError('Digite um preço válido');
        priceInput.focus();
        return;
    }

    if (quantity <= 0) {
        showError('Quantidade deve ser maior que zero');
        quantityInput.focus();
        return;
    }

    const item = {
        id: nextItemId++,
        name: name,
        price: price,
        quantity: quantity,
        subtotal: price * quantity
    };

    items.push(item);

    // Limpar formulário
    nameInput.value = '';
    priceInput.value = '';
    quantityInput.value = '1';
    updateItemSubtotal();
    nameInput.focus();

    updateItemsList();
    updateItemsActionButtons();
}

function removeItem(id) {
    items = items.filter(item => item.id !== id);
    updateItemsList();
    updateItemsActionButtons();
}

function updateItemSubtotal() {
    const price = parseFloat(document.getElementById('item-price').value) || 0;
    const quantity = parseInt(document.getElementById('item-quantity').value) || 1;
    const subtotal = price * quantity;

    document.getElementById('item-subtotal').textContent = formatCurrency(subtotal);
}

function updateItemsList() {
    const itemsList = document.getElementById('items-list');
    const totalAmount = document.getElementById('total-amount');

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    totalAmount.textContent = formatCurrency(total);

    if (items.length === 0) {
        itemsList.innerHTML = `
                    <div class="empty-state rounded-xl p-8 text-center">
                        <svg class="w-12 h-12 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                        </svg>
                        <p class="text-gray-400 text-lg">Nenhum item adicionado</p>
                        <p class="text-gray-600 text-sm mt-1">Adicione os itens da conta acima</p>
                    </div>
                `;
        return;
    }

    itemsList.innerHTML = items.map(item => `
                <div class="person-card rounded-xl p-4 card-hover">
                    <div class="flex items-center justify-between">
                        <div class="flex-1">
                            <div class="flex items-center justify-between mb-2">
                                <h4 class="font-semibold text-white">${item.name}</h4>
                                <span class="text-lg font-bold text-green-400">${formatCurrency(item.subtotal)}</span>
                            </div>
                            <div class="flex items-center space-x-4 text-sm text-gray-400">
                                <span>${formatCurrency(item.price)} × ${item.quantity}</span>
                                <span class="text-gray-600">•</span>
                                <span>Quantidade: ${item.quantity}</span>
                            </div>
                        </div>
                        <button 
                            onclick="removeItem(${item.id})" 
                            class="remove-btn ml-4 w-8 h-8 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-full flex items-center justify-center transition-all duration-200"
                            title="Remover ${item.name}">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');
}

function updateItemsActionButtons() {
    const actionButtons = document.getElementById('items-action-buttons');
    if (items.length > 0) {
        actionButtons.classList.remove('hidden');
        actionButtons.classList.add('flex');
    } else {
        actionButtons.classList.add('hidden');
        actionButtons.classList.remove('flex');
    }
}

function clearAllItems() {
    if (items.length === 0) return;

    if (confirm(`Remover todos os ${items.length} itens da lista?`)) {
        items = [];
        updateItemsList();
        updateItemsActionButtons();
        document.getElementById('item-name').focus();
    }
}

function proceedToSplit() {
    if (items.length === 0) {
        showError('Adicione pelo menos um item');
        return;
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    showResults();
}

function showResults() {
    const itemsContainer = document.getElementById('items--container');
    const resultContainer = document.getElementById('result--container');
    const splitResultDiv = document.getElementById('split-result');

    // Calcular o total da conta
    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);

    // Calcular valor por pessoa (divisão igual)
    const amountPerPerson = totalAmount / people.length;

    // Gerar HTML com o resultado da divisão
    splitResultDiv.innerHTML = `
        <div class="bg-gray-800 rounded-xl p-6 mb-6">
            <div class="text-center mb-4">
                <h3 class="text-xl font-semibold text-white mb-2">Resumo da Conta</h3>
                <div class="flex justify-between items-center text-lg">
                    <span class="text-gray-400">Total da conta:</span>
                    <span class="font-bold text-green-400">${formatCurrency(totalAmount)}</span>
                </div>
                <div class="flex justify-between items-center text-lg mt-2">
                    <span class="text-gray-400">Dividido por ${people.length} ${people.length === 1 ? 'pessoa' : 'pessoas'}:</span>
                    <span class="font-bold text-blue-400">${formatCurrency(amountPerPerson)}</span>
                </div>
            </div>
        </div>
        
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            ${people.map(person => `
                <div class="person-card rounded-xl p-4 card-hover">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span class="text-white font-semibold">${person.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div class="flex-1">
                            <p class="font-semibold text-white">${person.name}</p>
                            <p class="text-2xl font-bold text-green-400">${formatCurrency(amountPerPerson)}</p>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="bg-gray-800 rounded-xl p-4 mt-6">
            <h4 class="font-semibold text-white mb-3">Itens da conta:</h4>
            <div class="space-y-2">
                ${items.map(item => `
                    <div class="flex justify-between items-center text-sm">
                        <span class="text-gray-300">${item.name} (${item.quantity}x)</span>
                        <span class="text-gray-400">${formatCurrency(item.subtotal)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Mostrar a tela de resultado
    itemsContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Função para reiniciar a aplicação
function startOver() {
    // Resetar todas as variáveis
    people = [];
    items = [];
    nextId = 1;
    nextItemId = 1;

    // Mostrar tela inicial
    const resultContainer = document.getElementById('result--container');
    const introContainer = document.getElementById('intro--container');

    resultContainer.classList.add('hidden');
    introContainer.classList.remove('hidden');

    // Resetar as listas
    updatePeopleList();
    updateItemsList();
    updateActionButtons();
    updateItemsActionButtons();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function handleEnterKey(event) {
    if (event.key === 'Enter') {
        addPerson();
    }
}

function showError(message) {
    // Toast notification simples
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-4 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 fade-in';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Variáveis para divisão personalizada
let divisionType = 'equal'; // 'equal' ou 'custom'
let customDivision = {}; // { itemId: [personIds] }

// Navegar para seleção de tipo de divisão
function proceedToSplit() {
    if (items.length === 0) {
        showError('Adicione pelo menos um item');
        return;
    }

    showDivisionTypeSelection();
}

function showDivisionTypeSelection() {
    const itemsContainer = document.getElementById('items--container');
    const divisionTypeContainer = document.getElementById('division-type--container');

    itemsContainer.classList.add('hidden');
    divisionTypeContainer.classList.remove('hidden');

    // Atualizar informações
    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const equalAmount = total / people.length;

    document.getElementById('division-total').textContent = formatCurrency(total);
    document.getElementById('division-people-count').textContent = `${people.length} ${people.length === 1 ? 'pessoa' : 'pessoas'}`;
    document.getElementById('equal-amount').textContent = formatCurrency(equalAmount);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackToItems() {
    const divisionTypeContainer = document.getElementById('division-type--container');
    const itemsContainer = document.getElementById('items--container');

    divisionTypeContainer.classList.add('hidden');
    itemsContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectDivisionType(type) {
    divisionType = type;

    if (type === 'equal') {
        showResults();
    } else {
        showCustomDivision();
    }
}

function showCustomDivision() {
    const divisionTypeContainer = document.getElementById('division-type--container');
    const customDivisionContainer = document.getElementById('custom-division--container');

    divisionTypeContainer.classList.add('hidden');
    customDivisionContainer.classList.remove('hidden');

    // Inicializar divisão personalizada
    initializeCustomDivision();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackToDivisionType() {
    const customDivisionContainer = document.getElementById('custom-division--container');
    const divisionTypeContainer = document.getElementById('division-type--container');

    customDivisionContainer.classList.add('hidden');
    divisionTypeContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initializeCustomDivision() {
    customDivision = {};
    const divisionList = document.getElementById('custom-division-list');

    divisionList.innerHTML = items.map(item => `
        <div class="item-division-card rounded-xl p-6">
            <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                        <h4 class="font-semibold text-white text-lg">${item.name}</h4>
                        <span class="text-xl font-bold text-green-400">${formatCurrency(item.subtotal)}</span>
                    </div>
                    <div class="text-sm text-gray-400">
                        ${formatCurrency(item.price)} × ${item.quantity} ${item.quantity === 1 ? 'unidade' : 'unidades'}
                    </div>
                </div>
                
                <div class="lg:w-80">
                    <p class="text-sm font-medium text-gray-400 mb-3">Quem vai pagar este item?</p>
                    <div class="grid grid-cols-1 gap-2">
                        ${people.map(person => `
                            <label class="division-person-card rounded-lg p-3 cursor-pointer flex items-center space-x-3">
                                <input type="checkbox" 
                                       class="person-checkbox" 
                                       data-item-id="${item.id}" 
                                       data-person-id="${person.id}"
                                       onchange="updateItemDivision(${item.id}, ${person.id}, this.checked)">
                                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                    <span class="text-white font-semibold text-xs">${person.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <span class="text-white font-medium">${person.name}</span>
                            </label>
                        `).join('')}
                        
                        <button onclick="selectAllForItem(${item.id})" 
                                class="btn-secondary text-white font-medium py-2 px-4 rounded-lg text-sm mt-2">
                            Selecionar todos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    updateCustomDivisionProgress();
    updateCustomSummary();
}

function updateItemDivision(itemId, personId, isSelected) {
    if (!customDivision[itemId]) {
        customDivision[itemId] = [];
    }

    if (isSelected) {
        if (!customDivision[itemId].includes(personId)) {
            customDivision[itemId].push(personId);
        }
    } else {
        customDivision[itemId] = customDivision[itemId].filter(id => id !== personId);
    }

    updateCustomDivisionProgress();
    updateCustomSummary();
    updateItemCardAppearance(itemId);
}

function selectAllForItem(itemId) {
    customDivision[itemId] = people.map(person => person.id);

    // Atualizar checkboxes
    const checkboxes = document.querySelectorAll(`input[data-item-id="${itemId}"]`);
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });

    updateCustomDivisionProgress();
    updateCustomSummary();
    updateItemCardAppearance(itemId);
}

function updateItemCardAppearance(itemId) {
    const itemCard = document.querySelector(`input[data-item-id="${itemId}"]`).closest('.item-division-card');
    const selectedCount = customDivision[itemId] ? customDivision[itemId].length : 0;

    if (selectedCount === people.length) {
        itemCard.classList.add('all-selected');
    } else {
        itemCard.classList.remove('all-selected');
    }
}

function updateCustomDivisionProgress() {
    const totalItems = items.length;
    const completedItems = Object.keys(customDivision).filter(itemId =>
        customDivision[itemId] && customDivision[itemId].length > 0
    ).length;

    const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

    document.getElementById('division-progress').textContent = `${completedItems} / ${totalItems} itens divididos`;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Habilitar/desabilitar botão finalizar
    const finishBtn = document.getElementById('finish-custom-btn');
    if (completedItems === totalItems) {
        finishBtn.disabled = false;
        finishBtn.classList.remove('opacity-50');
    } else {
        finishBtn.disabled = true;
        finishBtn.classList.add('opacity-50');
    }
}

function updateCustomSummary() {
    const summary = document.getElementById('custom-summary');
    const personTotals = {};

    // Inicializar totais
    people.forEach(person => {
        personTotals[person.id] = { name: person.name, total: 0, items: [] };
    });

    // Calcular totais por pessoa
    items.forEach(item => {
        const assignedPeople = customDivision[item.id] || [];
        if (assignedPeople.length > 0) {
            const costPerPerson = item.subtotal / assignedPeople.length;
            assignedPeople.forEach(personId => {
                personTotals[personId].total += costPerPerson;
                personTotals[personId].items.push({
                    name: item.name,
                    cost: costPerPerson,
                    shared: assignedPeople.length > 1
                });
            });
        }
    });

    summary.innerHTML = people.map(person => {
        const personData = personTotals[person.id];
        return `
            <div class="summary-person-card flex items-center justify-between">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span class="text-white font-semibold text-xs">${person.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <span class="text-white font-medium">${person.name}</span>
                </div>
                <span class="font-bold text-green-400">${formatCurrency(personData.total)}</span>
            </div>
        `;
    }).join('');
}

function finishCustomDivision() {
    showResults();
}

// Variáveis para gorjeta
let tipEnabled = false;
let tipAmount = 0;
let tipPercentage = 0;

function toggleTipSection() {
    const tipToggle = document.getElementById('tip-toggle');
    const tipSection = document.getElementById('tip-section');

    tipEnabled = tipToggle.checked;

    if (tipEnabled) {
        tipSection.classList.remove('hidden');
        updateTipCalculations();
    } else {
        tipSection.classList.add('hidden');
        resetTip();
    }

    updateDivisionTotals();
}

function setTipPercentage(percentage) {
    tipPercentage = percentage;
    document.getElementById('tip-percentage').value = percentage;

    // Atualizar botões visuais
    updateTipButtons();

    // Calcular valor da gorjeta
    calculateTipFromPercentage();
}

function updateTipButtons() {
    const buttons = document.querySelectorAll('.tip-btn');
    const currentPercentage = parseFloat(document.getElementById('tip-percentage').value) || 0;

    buttons.forEach(button => {
        const buttonPercentage = parseInt(button.textContent);
        if (buttonPercentage === currentPercentage) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

function calculateTipFromPercentage() {
    const percentage = parseFloat(document.getElementById('tip-percentage').value) || 0;
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);

    tipPercentage = percentage;
    tipAmount = (subtotal * percentage) / 100;

    document.getElementById('tip-amount').value = tipAmount.toFixed(2);
    updateTipCalculations();
    updateTipButtons();
}

function calculateTipFromAmount() {
    const amount = parseFloat(document.getElementById('tip-amount').value) || 0;
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);

    tipAmount = amount;
    tipPercentage = subtotal > 0 ? (amount / subtotal) * 100 : 0;

    document.getElementById('tip-percentage').value = tipPercentage.toFixed(1);
    updateTipCalculations();
    updateTipButtons();
}

function updateTipCalculations() {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const total = subtotal + (tipEnabled ? tipAmount : 0);

    document.getElementById('tip-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('tip-value').textContent = formatCurrency(tipEnabled ? tipAmount : 0);
    document.getElementById('tip-total').textContent = formatCurrency(total);
}

function resetTip() {
    tipAmount = 0;
    tipPercentage = 0;
    document.getElementById('tip-percentage').value = '';
    document.getElementById('tip-amount').value = '';
    updateTipButtons();
    updateTipCalculations();
}

function updateDivisionTotals() {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const total = subtotal + (tipEnabled ? tipAmount : 0);
    const equalAmount = total / people.length;

    document.getElementById('division-total').textContent = formatCurrency(total);
    document.getElementById('equal-amount').textContent = formatCurrency(equalAmount);
}

// Atualizar função showDivisionTypeSelection para incluir gorjeta
function showDivisionTypeSelection() {
    const itemsContainer = document.getElementById('items--container');
    const divisionTypeContainer = document.getElementById('division-type--container');

    itemsContainer.classList.add('hidden');
    divisionTypeContainer.classList.remove('hidden');

    // Resetar gorjeta ao entrar na tela
    document.getElementById('tip-toggle').checked = false;
    document.getElementById('tip-section').classList.add('hidden');
    resetTip();
    tipEnabled = false;

    // Atualizar informações
    updateTipCalculations();
    updateDivisionTotals();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Atualizar função showResults para incluir gorjeta nos cálculos
function showResults() {
    const itemsContainer = document.getElementById('items--container');
    const divisionTypeContainer = document.getElementById('division-type--container');
    const customDivisionContainer = document.getElementById('custom-division--container');
    const resultContainer = document.getElementById('result--container');
    const splitResultDiv = document.getElementById('split-result');

    // Calcular totais
    const itemsTotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const totalWithTip = itemsTotal + (tipEnabled ? tipAmount : 0);

    let resultHTML = '';

    if (divisionType === 'equal') {
        // Divisão igual
        const amountPerPerson = totalWithTip / people.length;
        const tipPerPerson = tipEnabled ? tipAmount / people.length : 0;

        resultHTML = `
            <div class="bg-gray-800 rounded-xl p-6 mb-6">
                <div class="text-center mb-4">
                    <h3 class="text-xl font-semibold text-white mb-4">Divisão Igual</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between items-center text-lg">
                            <span class="text-gray-400">Subtotal dos itens:</span>
                            <span class="font-bold text-white">${formatCurrency(itemsTotal)}</span>
                        </div>
                        ${tipEnabled ? `
                            <div class="flex justify-between items-center text-lg">
                                <span class="text-gray-400">Gorjeta/Taxa (${tipPercentage.toFixed(1)}%):</span>
                                <span class="font-bold text-blue-400">${formatCurrency(tipAmount)}</span>
                            </div>
                        ` : ''}
                        <div class="border-t border-gray-700 pt-2">
                            <div class="flex justify-between items-center text-xl">
                                <span class="text-white font-semibold">Total:</span>
                                <span class="font-bold text-green-400">${formatCurrency(totalWithTip)}</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center text-lg mt-4 p-3 bg-green-500/10 rounded-lg">
                            <span class="text-green-400">Por pessoa (${people.length}):</span>
                            <span class="font-bold text-green-400 text-2xl">${formatCurrency(amountPerPerson)}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                ${people.map(person => `
                    <div class="person-card rounded-xl p-4 card-hover">
                        <div class="flex items-center space-x-3">
                            <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <span class="text-white font-semibold">${person.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div class="flex-1">
                                <p class="font-semibold text-white">${person.name}</p>
                                <p class="text-2xl font-bold text-green-400">${formatCurrency(amountPerPerson)}</p>
                                ${tipEnabled ? `<p class="text-sm text-gray-400">Inclui gorjeta: ${formatCurrency(tipPerPerson)}</p>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        // Divisão personalizada com gorjeta
        const personTotals = {};

        // Inicializar totais
        people.forEach(person => {
            personTotals[person.id] = { name: person.name, total: 0, items: [], tipShare: 0 };
        });

        // Calcular totais por pessoa dos itens
        items.forEach(item => {
            const assignedPeople = customDivision[item.id] || [];
            if (assignedPeople.length > 0) {
                const costPerPerson = item.subtotal / assignedPeople.length;
                assignedPeople.forEach(personId => {
                    personTotals[personId].total += costPerPerson;
                    personTotals[personId].items.push({
                        name: item.name,
                        cost: costPerPerson,
                        shared: assignedPeople.length > 1,
                        sharedWith: assignedPeople.length
                    });
                });
            }
        });

        // Distribuir gorjeta proporcionalmente (ou igualmente se ninguém tem itens)
        if (tipEnabled && tipAmount > 0) {
            const peopleWithItems = people.filter(person => personTotals[person.id].total > 0);

            if (peopleWithItems.length > 0) {
                // Distribuir gorjeta proporcionalmente aos gastos
                const totalSpent = peopleWithItems.reduce((sum, person) => sum + personTotals[person.id].total, 0);
                peopleWithItems.forEach(person => {
                    const proportion = personTotals[person.id].total / totalSpent;
                    personTotals[person.id].tipShare = tipAmount * proportion;
                    personTotals[person.id].total += personTotals[person.id].tipShare;
                });
            } else {
                // Se ninguém tem itens, dividir gorjeta igualmente
                const tipPerPerson = tipAmount / people.length;
                people.forEach(person => {
                    personTotals[person.id].tipShare = tipPerPerson;
                    personTotals[person.id].total += tipPerPerson;
                });
            }
        }

        resultHTML = `
            <div class="bg-gray-800 rounded-xl p-6 mb-6">
                <div class="text-center mb-4">
                    <h3 class="text-xl font-semibold text-white mb-4">Divisão Personalizada</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between items-center text-lg">
                            <span class="text-gray-400">Subtotal dos itens:</span>
                            <span class="font-bold text-white">${formatCurrency(itemsTotal)}</span>
                        </div>
                        ${tipEnabled ? `
                            <div class="flex justify-between items-center text-lg">
                                <span class="text-gray-400">Gorjeta/Taxa (${tipPercentage.toFixed(1)}%):</span>
                                <span class="font-bold text-blue-400">${formatCurrency(tipAmount)}</span>
                            </div>
                        ` : ''}
                        <div class="border-t border-gray-700 pt-2">
                            <div class="flex justify-between items-center text-xl">
                                <span class="text-white font-semibold">Total:</span>
                                <span class="font-bold text-green-400">${formatCurrency(totalWithTip)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="space-y-4">
                ${people.map(person => {
            const personData = personTotals[person.id];
            return `
                        <div class="person-card rounded-xl p-6 card-hover">
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center space-x-3">
                                    <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                        <span class="text-white font-semibold">${person.name.charAt(0).toUpperCase()}</span>
                                    </div>
                                    <div>
                                        <p class="font-semibold text-white">${person.name}</p>
                                        <p class="text-2xl font-bold text-green-400">${formatCurrency(personData.total)}</p>
                                        ${tipEnabled && personData.tipShare > 0 ? `<p class="text-sm text-gray-400">Inclui gorjeta: ${formatCurrency(personData.tipShare)}</p>` : ''}
                                    </div>
                                </div>
                            </div>
                            
                            ${personData.items.length > 0 ? `
                                <div class="bg-gray-900/50 rounded-lg p-4">
                                    <h4 class="text-sm font-medium text-gray-400 mb-2">Itens:</h4>
                                    <div class="space-y-1">
                                        ${personData.items.map(item => `
                                            <div class="flex justify-between items-center text-sm">
                                                <span class="text-gray-300">
                                                    ${item.name}
                                                    ${item.shared ? `<span class="text-gray-500">(dividido com ${item.sharedWith})</span>` : ''}
                                                </span>
                                                <span class="text-gray-400">${formatCurrency(item.cost)}</span>
                                            </div>
                                        `).join('')}
                                        ${tipEnabled && personData.tipShare > 0 ? `
                                            <div class="flex justify-between items-center text-sm border-t border-gray-700 pt-1 mt-2">
                                                <span class="text-blue-300">Gorjeta/Taxa</span>
                                                <span class="text-blue-400">${formatCurrency(personData.tipShare)}</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>
                            ` : `
                                <div class="bg-gray-900/50 rounded-lg p-4 text-center">
                                    <p class="text-gray-500 text-sm">
                                        ${personData.total > 0 ? 'Apenas gorjeta/taxa' : 'Nenhum item atribuído'}
                                    </p>
                                </div>
                            `}
                        </div>
                    `;
        }).join('')}
            </div>
        `;
    }

    // Adicionar resumo dos itens
    resultHTML += `
        <div class="bg-gray-800 rounded-xl p-4 mt-6">
            <h4 class="font-semibold text-white mb-3">Itens da conta:</h4>
            <div class="space-y-2">
                ${items.map(item => `
                    <div class="flex justify-between items-center text-sm">
                        <span class="text-gray-300">${item.name} (${item.quantity}x)</span>
                        <span class="text-gray-400">${formatCurrency(item.subtotal)}</span>
                    </div>
                `).join('')}
                ${tipEnabled ? `
                    <div class="flex justify-between items-center text-sm border-t border-gray-700 pt-2 mt-2">
                        <span class="text-blue-300">Gorjeta/Taxa (${tipPercentage.toFixed(1)}%)</span>
                        <span class="text-blue-400">${formatCurrency(tipAmount)}</span>
                    </div>
                ` : ''}
                <div class="flex justify-between items-center font-semibold border-t border-gray-700 pt-2 mt-2">
                    <span class="text-white">Total Geral</span>
                    <span class="text-green-400">${formatCurrency(totalWithTip)}</span>
                </div>
            </div>
        </div>
    `;

    splitResultDiv.innerHTML = resultHTML;

    // Mostrar a tela de resultado
    itemsContainer.classList.add('hidden');
    divisionTypeContainer.classList.add('hidden');
    customDivisionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Atualizar função startOver para resetar gorjeta
function startOver() {
    // Resetar todas as variáveis
    people = [];
    items = [];
    nextId = 1;
    nextItemId = 1;
    divisionType = 'equal';
    customDivision = {};
    tipEnabled = false;
    tipAmount = 0;
    tipPercentage = 0;

    // Mostrar tela inicial
    const resultContainer = document.getElementById('result--container');
    const divisionTypeContainer = document.getElementById('division-type--container');
    const customDivisionContainer = document.getElementById('custom-division--container');
    const introContainer = document.getElementById('intro--container');

    resultContainer.classList.add('hidden');
    divisionTypeContainer.classList.add('hidden');
    customDivisionContainer.classList.add('hidden');
    introContainer.classList.remove('hidden');

    // Resetar as listas
    updatePeopleList();
    updateItemsList();
    updateActionButtons();
    updateItemsActionButtons();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicializar
updatePeopleList();