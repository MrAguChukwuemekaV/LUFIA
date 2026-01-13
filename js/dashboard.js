// Stock data for chart
const stockData = {
    labels: ['1', '5', '10', '15', '20', '25', '30'],
    datasets: [{
        label: 'AAPL Stock Price',
        data: [170, 172.5, 171.2, 173.8, 175.5, 177, 179.3],
        borderColor: '#00c9ff',
        backgroundColor: 'rgba(0, 201, 255, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#00c9ff',
        pointRadius: 5,
        fill: true,
        tension: 0.4
    }]
};

// Chart configuration
const config = {
    type: 'line',
    data: stockData,
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                mode: 'index',
                intersect: false
            }
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    color: '#b0bec5'
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    color: '#b0bec5',
                    callback: function(value) {
                        return '$' + value;
                    }
                }
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    }
};

// Initialize chart
const stockChart = new Chart(
    document.getElementById('stockChart'),
    config
);

// Portfolio data
const portfolioData = [
    { symbol: 'AAPL', name: 'Apple Inc.', shares: 15, price: 179.32, change: 2.14 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 8, price: 340.54, change: 0.76 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 5, price: 138.25, change: -0.32 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 6, price: 145.18, change: 1.25 },
    { symbol: 'TSLA', name: 'Tesla Inc.', shares: 10, price: 260.72, change: 3.42 }
];

// Watchlist data
const watchlistData = [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 459.77, change: 4.32 },
    { symbol: 'META', name: 'Meta Platforms', price: 312.64, change: -1.25 },
    { symbol: 'JPM', name: 'JPMorgan Chase', price: 156.28, change: 0.89 },
    { symbol: 'V', name: 'Visa Inc.', price: 250.13, change: 0.45 }
];

// News data
const newsData = [
    {
        title: 'Fed Holds Rates Steady, Signals Possible Hike Later This Year',
        date: 'Jun 14, 2023',
        content: 'The Federal Reserve left interest rates unchanged but indicated that further rate increases are likely later this year to combat persistent inflation.....Read More'
    },
    {
        title: 'Tech Stocks Rally as AI Investments Boost Market Sentiment',
        date: 'Jun 12, 2023',
        content: 'Major technology companies led the market higher as investors cheered new artificial intelligence initiatives and strong earnings projections.....Read More'
    },
    {
        title: 'Oil Prices Surge as OPEC+ Announces Production Cuts',
        date: 'Jun 10, 2023',
        content: 'Crude oil prices jumped 5% after OPEC and its allies agreed to extend production cuts through the end of the year........Read More'
    },
    {
        title: 'New Regulations Proposed for Cryptocurrency Exchanges',
        date: 'Jun 8, 2023',
        content: 'Financial regulators unveiled a comprehensive set of proposed rules aimed at increasing oversight of cryptocurrency trading platforms.......Read More'
    }
];

// Populate portfolio
const portfolioList = document.getElementById('portfolioList');
portfolioData.forEach(stock => {
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    
    const value = stock.shares * stock.price;
    const changeClass = stock.change >= 0 ? 'positive' : 'negative';
    const changeIcon = stock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
    
    item.innerHTML = `
        <div class="stock-info">
            <div class="stock-symbol">${stock.symbol}</div>
            <div class="stock-name">${stock.name}</div>
        </div>
        <div class="stock-value">
            <div>${stock.shares} shares</div>
            <div class="change ${changeClass}">
                <i class="fas ${changeIcon}"></i>
                <span>${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%</span>
            </div>
            <div>$${value.toFixed(2)}</div>
        </div>
    `;
    
    portfolioList.appendChild(item);
});

// Populate watchlist
const watchlist = document.getElementById('watchlist');
watchlistData.forEach(stock => {
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    
    const changeClass = stock.change >= 0 ? 'positive' : 'negative';
    const changeIcon = stock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
    
    item.innerHTML = `
        <div class="stock-info">
            <div class="stock-symbol">${stock.symbol}</div>
            <div class="stock-name">${stock.name}</div>
        </div>
        <div class="stock-value">
            <div>$${stock.price.toFixed(2)}</div>
            <div class="change ${changeClass}">
                <i class="fas ${changeIcon}"></i>
                <span>${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%</span>
            </div>
        </div>
    `;
    
    watchlist.appendChild(item);
});

// Populate news
const newsGrid = document.getElementById('newsGrid');
newsData.forEach(news => {
    const card = document.createElement('div');
    card.className = 'news-card';
    
    card.innerHTML = `
        <div class="news-title">${news.title}</div>
        <div class="news-date">${news.date}</div>
        <div class="news-content">${news.content}</div>
    `;
    
    newsGrid.appendChild(card);
});

// Trading form functionality
const quantityInput = document.getElementById('quantity');
const symbolSelect = document.getElementById('symbol');
const estimatedCost = document.getElementById('estimatedCost');

function updateEstimatedCost() {
    const selectedSymbol = symbolSelect.value;
    const quantity = parseInt(quantityInput.value) || 0;
    
    // Find the current price of the selected stock
    const stock = portfolioData.find(item => item.symbol === selectedSymbol) || 
                  watchlistData.find(item => item.symbol === selectedSymbol);
    
    if (stock) {
        const cost = quantity * stock.price;
        estimatedCost.textContent = `$${cost.toFixed(2)}`;
    }
}

// Event listeners for form updates
quantityInput.addEventListener('input', updateEstimatedCost);
symbolSelect.addEventListener('change', updateEstimatedCost);

// Initialize estimated cost
updateEstimatedCost();

// Time selector functionality
const timeButtons = document.querySelectorAll('.time-btn');
timeButtons.forEach(button => {
    button.addEventListener('click', function() {
        timeButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        // Simulate data update for different time periods
        const periods = ['1D', '1W', '1M', '3M', '1Y'];
        const periodIndex = periods.indexOf(this.textContent);
        
        // Generate new data for the chart
        const newData = Array.from({length: 7}, (_, i) => {
            const base = 170 + periodIndex * 5;
            return base + Math.sin(i) * (3 + periodIndex) + i * (0.5 + periodIndex * 0.2);
        });
        
        stockChart.data.datasets[0].data = newData;
        stockChart.update();
    });
});

// Trade type buttons
const tradeButtons = document.querySelectorAll('.trade-btn');
tradeButtons.forEach(button => {
    button.addEventListener('click', function() {
        tradeButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const tradeType = this.textContent;
        const submitButton = document.querySelector('.trade-btn-submit');
        
        if (tradeType === 'Buy') {
            submitButton.textContent = 'Place Buy Order';
            submitButton.style.background = 'linear-gradient(90deg, #00c9ff, #92fe9d)';
        } else {
            submitButton.textContent = 'Place Sell Order';
            submitButton.style.background = 'linear-gradient(90deg, #ff416c, #ff4b2b)';
        }
    });
});

// Place order functionality
const submitButton = document.querySelector('.trade-btn-submit');
submitButton.addEventListener('click', function() {
    const symbol = symbolSelect.value;
    const quantity = parseInt(quantityInput.value) || 0;
    const orderType = document.getElementById('orderType').value;
    const isBuy = document.querySelector('.trade-btn.active').textContent === 'Buy';
    
    if (quantity <= 0) {
        alert('Please enter a valid quantity');
        return;
    }
    
    // Find stock price
    const stock = portfolioData.find(item => item.symbol === symbol) || 
                  watchlistData.find(item => item.symbol === symbol);
    
    if (!stock) {
        alert('Stock data not found');
        return;
    }
    
    const total = quantity * stock.price;
    const action = isBuy ? 'BUY' : 'SELL';
    
    alert(`Order placed!\n${action} ${quantity} shares of ${symbol} @ $${stock.price.toFixed(2)}\nTotal: $${total.toFixed(2)}\nOrder Type: ${orderType}`);
});

// Simulate changing prices
setInterval(() => {
    // Update portfolio and watchlist prices with small random changes
    portfolioData.forEach(stock => {
        const change = (Math.random() - 0.5) * 0.5;
        stock.price *= (1 + change/100);
        stock.change += change;
    });
    
    watchlistData.forEach(stock => {
        const change = (Math.random() - 0.5) * 0.5;
        stock.price *= (1 + change/100);
        stock.change += change;
    });
    
    // Refresh the display
    portfolioList.innerHTML = '';
    portfolioData.forEach(stock => {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        
        const value = stock.shares * stock.price;
        const changeClass = stock.change >= 0 ? 'positive' : 'negative';
        const changeIcon = stock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
        
        item.innerHTML = `
            <div class="stock-info">
                <div class="stock-symbol">${stock.symbol}</div>
                <div class="stock-name">${stock.name}</div>
            </div>
            <div class="stock-value">
                <div>${stock.shares} shares</div>
                <div class="change ${changeClass}">
                    <i class="fas ${changeIcon}"></i>
                    <span>${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%</span>
                </div>
                <div>$${value.toFixed(2)}</div>
            </div>
        `;
        
        portfolioList.appendChild(item);
    });
    
    watchlist.innerHTML = '';
    watchlistData.forEach(stock => {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        
        const changeClass = stock.change >= 0 ? 'positive' : 'negative';
        const changeIcon = stock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
        
        item.innerHTML = `
            <div class="stock-info">
                <div class="stock-symbol">${stock.symbol}</div>
                <div class="stock-name">${stock.name}</div>
            </div>
            <div class="stock-value">
                <div>$${stock.price.toFixed(2)}</div>
                <div class="change ${changeClass}">
                    <i class="fas ${changeIcon}"></i>
                    <span>${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%</span>
                </div>
            </div>
        `;
        
        watchlist.appendChild(item);
    });
    
    // Update current stock price display
    const currentStockSymbol = document.querySelector('.stock-symbol').textContent;
    const currentStock = portfolioData.find(s => s.symbol === currentStockSymbol) || 
                        watchlistData.find(s => s.symbol === currentStockSymbol);
    
    if (currentStock) {
        document.querySelector('.current-price').textContent = `$${currentStock.price.toFixed(2)}`;
        const changeElement = document.querySelector('.stock-display .change');
        changeElement.className = `change ${currentStock.change >= 0 ? 'positive' : 'negative'}`;
        changeElement.innerHTML = `
            <i class="fas ${currentStock.change >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
            <span>${currentStock.change >= 0 ? '+' : ''}${currentStock.change.toFixed(2)}%</span>
        `;
    }
    
    // Update estimated cost in trading form
    updateEstimatedCost();
    
}, 5000); // Update every 5 seconds