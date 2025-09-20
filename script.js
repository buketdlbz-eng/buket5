const clothingData = [
    {
        name: "T-shirt",
        icon: "👕",
        water: 2700,
        carbon: 6.75,
        chemicals: 8,
        plasticWaste: 0,
        details: {
            waterUsage: "2,700 litre su (bir kişinin 3 yıl içeceği su)",
            carbonFootprint: "6.75 kg CO2 (45 km araba yolculuğu)",
            chemicalPollution: "8 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 2.5 kg tekstil atığı oluşur",
            pollutionSources: [
                { source: "Pamuk yetiştirme", impact: "Yoğun pestisit kullanımı" },
                { source: "Boyama işlemi", impact: "Su kaynaklarını kirletir" },
                { source: "Kimyasal işlemler", impact: "Hava kirliliği yaratır" },
                { source: "Taşıma", impact: "Karbon emisyonu artırır" }
            ],
            alternatives: [
                "Organik pamuktan üretilmiş t-shirt seç",
                "İkinci el t-shirt satın al",
                "Kaliteli, uzun ömürlü t-shirt tercih et",
                "T-shirtlerini uzun süre kullan",
                "Geri dönüşüm kutusuna at"
            ]
        }
    },
    {
        name: "Jean Pantolon",
        icon: "👖",
        water: 3800,
        carbon: 12.5,
        chemicals: 15,
        plasticWaste: 0.2,
        details: {
            waterUsage: "3,800 litre su (küvet 25 kez doldurur)",
            carbonFootprint: "12.5 kg CO2 (80 km araba yolculuğu)",
            chemicalPollution: "15 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 3.2 kg tekstil atığı oluşur",
            pollutionSources: [
                { source: "Pamuk üretimi", impact: "Aşırı su tüketimi" },
                { source: "İndigo boyası", impact: "Su kaynaklarını maviye boyar" },
                { source: "Taş yıkama", impact: "Silika tozu oluşturur" },
                { source: "Kimyasal yıkama", impact: "Toksin salar" }
            ],
            alternatives: [
                "Raw denim (az işlenmiş) jean al",
                "İkinci el jean mağazalarını tercih et",
                "Jeanini tamir ettir, atma",
                "Sık yıkama, daha uzun kullan",
                "Geri dönüşüme ver"
            ]
        }
    },
    {
        name: "Spor Ayakkabısı",
        icon: "👟",
        water: 1200,
        carbon: 8.5,
        chemicals: 12,
        plasticWaste: 0.8,
        details: {
            waterUsage: "1,200 litre su (duş alma 20 gün)",
            carbonFootprint: "8.5 kg CO2 (55 km araba yolculuğu)",
            chemicalPollution: "12 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 1.8 kg atık oluşur",
            pollutionSources: [
                { source: "Sentetik malzemeler", impact: "Mikroplastik salar" },
                { source: "Yapıştırıcılar", impact: "VOC emisyonu yapar" },
                { source: "Plastik taban", impact: "200 yıl çözünmez" },
                { source: "Paketleme", impact: "Ek plastik atık" }
            ],
            alternatives: [
                "Geri dönüştürülmüş malzemeli ayakkabı",
                "Kaliteli, uzun ömürlü model seç",
                "Ayakkabını tamir ettir",
                "İkinci el ayakkabı al",
                "Geri dönüşüm programına katıl"
            ]
        }
    },
    {
        name: "Sweatshirt",
        icon: "🧥",
        water: 2200,
        carbon: 9.2,
        chemicals: 10,
        plasticWaste: 0.3,
        details: {
            waterUsage: "2,200 litre su (küvet 14 kez dolacak)",
            carbonFootprint: "9.2 kg CO2 (60 km araba yolculuğu)",
            chemicalPollution: "10 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 2.8 kg atık oluşur",
            pollutionSources: [
                { source: "Pamuk-polyester karışımı", impact: "Su ve enerji yoğun" },
                { source: "Baskı işlemleri", impact: "Ağır metal içerir" },
                { source: "Fermuarlar", impact: "Metal atığı oluşturur" },
                { source: "Boyama", impact: "Su kirliliği yapar" }
            ],
            alternatives: [
                "Organik pamuk sweatshirt tercih et",
                "Lokal üretim markaları seç",
                "Kaliteli, dayanıklı model al",
                "Sweatshirtini tamir et",
                "Bağışla veya geri dönüştür"
            ]
        }
    },
    {
        name: "Etek",
        icon: "👗",
        water: 1800,
        carbon: 5.5,
        chemicals: 6,
        plasticWaste: 0.1,
        details: {
            waterUsage: "1,800 litre su (duş alma 15 gün)",
            carbonFootprint: "5.5 kg CO2 (35 km araba yolculuğu)",
            chemicalPollution: "6 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 1.5 kg atık oluşur",
            pollutionSources: [
                { source: "Kumaş üretimi", impact: "Su ve enerji yoğun" },
                { source: "Boyar maddeler", impact: "Su kaynaklarını kirletir" },
                { source: "Ütüleme", impact: "Enerji tüketimi" },
                { source: "Plastik aksesuarlar", impact: "Mikroplastik riski" }
            ],
            alternatives: [
                "Doğal kumaşlı etek seç",
                "Vintage etek al",
                "Çok renkli, uzun kullanımlık model",
                "Eteği farklı şekillerde kombinle",
                "Tamir et, atma"
            ]
        }
    },
    {
        name: "Ceket",
        icon: "🧥",
        water: 3200,
        carbon: 15.8,
        chemicals: 18,
        plasticWaste: 0.5,
        details: {
            waterUsage: "3,200 litre su (küvet 20 kez dolacak)",
            carbonFootprint: "15.8 kg CO2 (100 km araba yolculuğu)",
            chemicalPollution: "18 farklı kimyasal madde kullanılır",
            wasteGeneration: "Üretimde 4.1 kg atık oluşur",
            pollutionSources: [
                { source: "Yün/sentetik karışım", impact: "Yoğun işlem gerektirir" },
                { source: "Su geçirmez kaplama", impact: "PFAS kimyasalları içerir" },
                { source: "Metal aksesuarlar", impact: "Madencilik etkisi" },
                { source: "Astar kumaşı", impact: "Ek kaynak tüketimi" }
            ],
            alternatives: [
                "İkinci el kaliteli ceket al",
                "Çok amaçlı, mevsimlik model seç",
                "Doğal malzemeli ceket tercih et",
                "Ceketi yıllarca kullan",
                "Tamir servislerini kullan"
            ]
        }
    }
];

function renderClothingCards() {
    const grid = document.getElementById('clothingGrid');
    grid.innerHTML = '';
    
    clothingData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'clothing-card';
        card.onclick = () => showDetails(item);
        
        card.innerHTML = `
            <div class="clothing-icon">${item.icon}</div>
            <div class="clothing-name">${item.name}</div>
            <div class="quick-stats">
                <div class="stat">
                    <div class="stat-number">${item.water.toLocaleString()}</div>
                    <div class="stat-label">Litre Su</div>
                </div>
                <div class="stat">
                    <div class="stat-number">${item.carbon}</div>
                    <div class="stat-label">kg CO2</div>
                </div>
                <div class="stat">
                    <div class="stat-number">${item.chemicals}</div>
                    <div class="stat-label">Kimyasal</div>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function showDetails(item) {
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon">${item.icon}</div>
            <div class="detail-title">${item.name} Çevre Etkisi</div>
        </div>
        
        <div class="impact-grid">
            <div class="impact-card">
                <div class="impact-number">${item.water.toLocaleString()}</div>
                <div class="impact-label">Litre Su Tüketimi</div>
            </div>
            <div class="impact-card">
                <div class="impact-number">${item.carbon}</div>
                <div class="impact-label">kg CO2 Emisyonu</div>
            </div>
            <div class="impact-card">
                <div class="impact-number">${item.chemicals}</div>
                <div class="impact-label">Kimyasal Türü</div>
            </div>
            <div class="impact-card">
                <div class="impact-number">${item.plasticWaste}</div>
                <div class="impact-label">kg Plastik Atık</div>
            </div>
        </div>
        
        <div class="pollution-details">
            <h3>🚨 Kirlilik Kaynakları</h3>
            ${item.details.pollutionSources.map(source => `
                <div class="pollution-item">
                    <strong>${source.source}:</strong>
                    <span>${source.impact}</span>
                </div>
            `).join('')}
        </div>
        
        <div class="alternative-tips">
            <h3>💚 Çevre Dostu Alternatifler</h3>
            <ul>
                ${item.details.alternatives.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Modal kapatma
document.querySelector('.close').onclick = () => {
    document.getElementById('detailModal').style.display = 'none';
};

window.onclick = (event) => {
    const modal = document.getElementById('detailModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Sayfa yüklendiğinde kartları oluştur
document.addEventListener('DOMContentLoaded', () => {
    renderClothingCards();
});