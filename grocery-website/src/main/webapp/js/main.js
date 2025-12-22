// SBI Credit Card Website - Main JavaScript File
// Features: Filtering, Comparison, Search, Category Navigation

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    setupCategoryFilters();
    setupComparisonFeature();
});

// ==========================================
// 1. CATEGORY FILTERING
// ==========================================
function setupCategoryFilters() {
    const cards = document.querySelectorAll('[data-card-type]');
    
    // Create filter buttons dynamically
    const filterContainer = document.querySelector('.filter-container');
    if (filterContainer) {
        const categories = new Set();
        cards.forEach(card => {
            const type = card.getAttribute('data-card-type');
            if (type) categories.add(type);
        });
        
        // Add "All" button
        createFilterButton('all', 'All Cards', filterContainer);
        
        // Add category buttons
        categories.forEach(category => {
            createFilterButton(category, category, filterContainer);
        });
    }
}

function createFilterButton(value, label, container) {
    const button = document.createElement('button');
    button.className = 'filter-btn';
    if (value === 'all') button.classList.add('active');
    button.textContent = label;
    button.setAttribute('data-filter', value);
    button.onclick = function(e) {
        filterCards(value);
        // Update active state
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
    };
    container?.appendChild(button);
}

function filterCards(category) {
    const cards = document.querySelectorAll('[data-card-type]');
    cards.forEach(card => {
        const cardType = card.getAttribute('data-card-type');
        if (category === 'all' || cardType === category) {
            card.style.display = 'block';
            // Add fade-in animation
            card.classList.add('fade-in');
        } else {
            card.style.display = 'none';
        }
    });
}

// ==========================================
// 2. COMPARISON FEATURE
// ==========================================
let comparisonList = [];

function setupComparisonFeature() {
    const compareButtons = document.querySelectorAll('.btn-compare');
    compareButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const cardId = this.getAttribute('data-card-id');
            const cardName = this.getAttribute('data-card-name');
            toggleComparison(cardId, cardName);
        });
    });
}

function toggleComparison(cardId, cardName) {
    const index = comparisonList.findIndex(item => item.id === cardId);
    
    if (index > -1) {
        // Remove from comparison
        comparisonList.splice(index, 1);
    } else {
        // Add to comparison (max 3 cards)
        if (comparisonList.length < 3) {
            comparisonList.push({ id: cardId, name: cardName });
        } else {
            showNotification('You can compare up to 3 cards only', 'info');
            return;
        }
    }
    
    updateComparisonUI();
}

function updateComparisonUI() {
    const comparisonCounter = document.querySelector('.comparison-counter');
    if (comparisonCounter) {
        comparisonCounter.textContent = comparisonList.length;
        if (comparisonList.length > 0) {
            comparisonCounter.style.display = 'inline-block';
        } else {
            comparisonCounter.style.display = 'none';
        }
    }
}

// ==========================================
// 3. SEARCH FUNCTIONALITY
// ==========================================
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('[data-card-type]');
            
            cards.forEach(card => {
                const cardName = card.querySelector('.card-title')?.textContent.toLowerCase();
                const cardFeatures = card.querySelector('.feature-list')?.textContent.toLowerCase();
                
                if (cardName?.includes(searchTerm) || cardFeatures?.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// ==========================================
// 4. SORTING FUNCTIONALITY
// ==========================================
function sortCards(sortBy) {
    const cards = Array.from(document.querySelectorAll('[data-card-type]'));
    const container = document.querySelector('.cards-container');
    
    cards.sort((a, b) => {
        let aValue, bValue;
        
        switch(sortBy) {
            case 'annual-fee-low':
                aValue = parseInt(a.getAttribute('data-annual-fee') || 0);
                bValue = parseInt(b.getAttribute('data-annual-fee') || 0);
                return aValue - bValue;
            case 'annual-fee-high':
                aValue = parseInt(a.getAttribute('data-annual-fee') || 0);
                bValue = parseInt(b.getAttribute('data-annual-fee') || 0);
                return bValue - aValue;
            case 'credit-limit-high':
                aValue = parseInt(a.getAttribute('data-credit-limit') || 0);
                bValue = parseInt(b.getAttribute('data-credit-limit') || 0);
                return bValue - aValue;
            case 'name':
                aValue = a.getAttribute('data-card-name') || '';
                bValue = b.getAttribute('data-card-name') || '';
                return aValue.localeCompare(bValue);
            default:
                return 0;
        }
    });
    
    // Re-append sorted cards
    cards.forEach(card => {
        container?.appendChild(card);
    });
    
    showNotification('Cards sorted successfully', 'success');
}

// ==========================================
// 5. VIEW TOGGLE (Grid/List)
// ==========================================
function toggleView(viewType) {
    const cardsContainer = document.querySelector('.row');
    const gridBtn = document.querySelector('[data-view="grid"]');
    const listBtn = document.querySelector('[data-view="list"]');
    
    if (viewType === 'grid') {
        cardsContainer?.classList.remove('list-view');
        cardsContainer?.classList.add('grid-view');
        gridBtn?.classList.add('active');
        listBtn?.classList.remove('active');
    } else if (viewType === 'list') {
        cardsContainer?.classList.remove('grid-view');
        cardsContainer?.classList.add('list-view');
        listBtn?.classList.add('active');
        gridBtn?.classList.remove('active');
    }
    
    localStorage.setItem('preferredView', viewType);
}

// ==========================================
// 6. NOTIFICATION SYSTEM
// ==========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// 7. CARD COMPARISON VIEW
// ==========================================
function openComparisonPage() {
    if (comparisonList.length === 0) {
        showNotification('Please select at least one card to compare', 'warning');
        return;
    }
    
    // Build comparison URL
    const cardIds = comparisonList.map(item => item.id).join(',');
    window.location.href = `/compare?cards=${cardIds}`;
}

// ==========================================
// 8. FILTER BY ANNUAL FEE
// ==========================================
function filterByAnnualFee(maxFee) {
    const cards = document.querySelectorAll('[data-card-type]');
    cards.forEach(card => {
        const fee = parseInt(card.getAttribute('data-annual-fee') || 0);
        if (fee <= maxFee) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    showNotification(`Showing cards with annual fee ₹${maxFee} and below`, 'info');
}

// ==========================================
// 9. FILTER BY CREDIT LIMIT
// ==========================================
function filterByCreditLimit(minLimit) {
    const cards = document.querySelectorAll('[data-card-type]');
    cards.forEach(card => {
        const limit = parseInt(card.getAttribute('data-credit-limit') || 0);
        if (limit >= minLimit) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    showNotification(`Showing cards with credit limit ₹${minLimit}L and above`, 'info');
}

// ==========================================
// 10. INITIALIZE EVENT LISTENERS
// ==========================================
function initializeEventListeners() {
    // Search setup
    setupSearch();
    
    // Restore preferred view
    const preferredView = localStorage.getItem('preferredView') || 'grid';
    toggleView(preferredView);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// 11. RESPONSIVE DESIGN UTILITIES
// ==========================================
window.addEventListener('resize', function() {
    // Adjust card layout on resize
    const screenWidth = window.innerWidth;
    const cardsContainer = document.querySelector('.row');
    
    if (screenWidth < 768) {
        cardsContainer?.classList.add('mobile-view');
    } else {
        cardsContainer?.classList.remove('mobile-view');
    }
});

// ==========================================
// 12. APPLY NOW FUNCTIONALITY
// ==========================================
function applyForCard(cardName) {
    // Store selected card info
    sessionStorage.setItem('selectedCard', cardName);
    
    // Redirect to application form
    window.location.href = '/apply?card=' + encodeURIComponent(cardName);
    
    showNotification(`Redirecting to application form for ${cardName}`, 'info');
}

// ==========================================
// 13. FAVORITES/WISHLIST
// ==========================================
let favorites = JSON.parse(localStorage.getItem('favoriteCards')) || [];

function toggleFavorite(cardId, cardName) {
    const index = favorites.findIndex(fav => fav.id === cardId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification(`${cardName} removed from favorites`, 'info');
    } else {
        favorites.push({ id: cardId, name: cardName });
        showNotification(`${cardName} added to favorites`, 'success');
    }
    
    localStorage.setItem('favoriteCards', JSON.stringify(favorites));
    updateFavoriteUI(cardId);
}

function updateFavoriteUI(cardId) {
    const favoriteBtn = document.querySelector(`[data-favorite="${cardId}"]`);
    if (favoriteBtn) {
        const isFavorite = favorites.some(fav => fav.id === cardId);
        if (isFavorite) {
            favoriteBtn.classList.add('favorited');
            favoriteBtn.textContent = '❤️ Favorited';
        } else {
            favoriteBtn.classList.remove('favorited');
            favoriteBtn.textContent = '🤍 Add to Favorites';
        }
    }
}

// ==========================================
// 14. LOAD FAVORITES ON PAGE LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    favorites.forEach(fav => {
        updateFavoriteUI(fav.id);
    });
});

// ==========================================
// 15. EXPORT CARD DETAILS
// ==========================================
function exportCardDetails(cardId) {
    const card = document.querySelector(`[data-card-id="${cardId}"]`);
    if (!card) return;
    
    const cardName = card.querySelector('.card-title')?.textContent || 'Card';
    const cardDetails = card.innerText;
    
    // Create blob and download
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(cardDetails));
    element.setAttribute('download', `${cardName.replace(/\s+/g, '_')}_details.txt`);
    element.style.display = 'none';
    
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    showNotification(`${cardName} details exported successfully`, 'success');
}

// ==========================================
// 16. ANALYTICS TRACKING
// ==========================================
function trackCardClick(cardName, action) {
    // Log to console for development
    console.log(`[Analytics] ${action} - ${cardName}`);
    
    // In production, this would send to analytics service
    // Example: sendToAnalytics(cardName, action);
}
