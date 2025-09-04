// بيانات الأطباء (سيتم تحميلها من localStorage إذا وجدت)
let doctors = [];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
});

// تهيئة التطبيق
function initApp() {
    loadDoctors();
    renderDoctors();
    setupCountAnimation();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // البحث الرئيسي
    document.getElementById('mainSearch').addEventListener('input', filterDoctors);
    
    // فلاتر الأطباء
    document.getElementById('specialtyFilter').addEventListener('change', filterDoctors);
    document.getElementById('areaFilter').addEventListener('change', filterDoctors);
    document.getElementById('searchDoctors').addEventListener('input', filterDoctors);
    
    // إضافة طبيب جديد
    document.getElementById('doctorForm').addEventListener('submit', addNewDoctor);
    
    // اتصل بنا
    document.getElementById('contactForm').addEventListener('submit', handleContactForm);
    
    // القائمة المتنقلة
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// تحميل بيانات الأطباء من localStorage
function loadDoctors() {
    const savedDoctors = localStorage.getItem('ramadiDoctors');
    if (savedDoctors) {
        doctors = JSON.parse(savedDoctors);
    } else {
        // بيانات افتراضية
        doctors = [
            {
                id: 1,
                name: "د. محمد خضر العاني",
                specialty: "أسنان",
                phone: "07818626987 / 07740319649",
                area: "المركز",
                address: "الرمادي - مجاور مبنى المحافظة القديم",
                availability: "١٢:٠٠ ظهراً - ٨:٠٠ مساءً",
                image: "default.jpg",
                status: "approved"
            },
            {
                id: 2,
                name: "د. نبيل مظهر",
                specialty: "أورام",
                phone: "07827213347",
                area: "شارع المستشفى",
                address: "الرمادي - شارع المستشفى",
                availability: "٩:٠٠ صباحاً - ٥:٠٠ مساءً",
                image: "default.jpg",
                status: "approved"
            },
            {
                id: 3,
                name: "د. محمد عبد الله الدليمي",
                specialty: "جراحة عامة",
                phone: "07800185719",
                area: "حي الأطباء",
                address: "الرمادي - شارع المستودع",
                availability: "٣:٠٠ عصراً - ٨:٠٠ مساءً",
                image: "default.jpg",
                status: "approved"
            },
            {
                id: 4,
                name: "د. مصطفى رائد النعيمي",
                specialty: "أطفال",
                phone: "07881602288",
                area: "حي الأندلس",
                address: "الرمادي - بالقرب من مستشفى الصفوة",
                availability: "١٠:٠٠ صباحاً - ٦:٠٠ مساءً",
                image: "default.jpg",
                status: "approved"
            }
        ];
        saveDoctors();
    }
}

// حفظ الأطباء في localStorage
function saveDoctors() {
    localStorage.setItem('ramadiDoctors', JSON.stringify(doctors));
}

// عرض الأطباء في الشبكة
function renderDoctors(filteredDoctors = null) {
    const doctorsToRender = filteredDoctors || doctors.filter(doctor => doctor.status === "approved");
    const container = document.getElementById('doctorsContainer');
    
    if (doctorsToRender.length === 0) {
        container.innerHTML = '<div class="no-doctors">لم يتم العثور على أطباء</div>';
        return;
    }
    
    container.innerHTML = doctorsToRender.map(doctor => `
        <div class="doctor-card" data-id="${doctor.id}">
            <div class="doctor-image" style="background-image: url('images/doctors/${doctor.image}')"></div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <span class="doctor-specialty">${doctor.specialty}</span>
                <div class="doctor-details">
                    <p><i class="fas fa-phone"></i> ${doctor.phone}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${doctor.area}</p>
                    <p><i class="fas fa-clock"></i> ${doctor.availability}</p>
                    <p><i class="fas fa-map"></i> ${doctor.address}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// تصفية الأطباء
function filterDoctors() {
    const searchText = document.getElementById('mainSearch').value.toLowerCase() || 
                       document.getElementById('searchDoctors').value.toLowerCase();
    const specialty = document.getElementById('specialtyFilter').value;
    const area = document.getElementById('areaFilter').value;
    
    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchText) || 
                             doctor.specialty.toLowerCase().includes(searchText) || 
                             doctor.area.toLowerCase().includes(searchText);
        
        const matchesSpecialty = !specialty || doctor.specialty === specialty;
        const matchesArea = !area || doctor.area === area;
        const isApproved = doctor.status === "approved";
        
        return matchesSearch && matchesSpecialty && matchesArea && isApproved;
    });
    
    renderDoctors(filteredDoctors);
}

// إضافة طبيب جديد
function addNewDoctor(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const specialty = document.getElementById('specialty').value;
    const phone = document.getElementById('phone').value;
    const area = document.getElementById('area').value;
    const address = document.getElementById('address').value;
    const availability = document.getElementById('availability').value;
    
    const newDoctor = {
        id: Date.now(),
        name,
        specialty,
        phone,
        area,
        address,
        availability: availability || "غير محدد",
        image: "default.jpg",
        status: "pending" // يحتاج إلى موافقة المسؤول
    };
    
    doctors.push(newDoctor);
    saveDoctors();
    
    // إظهار رسالة نجاح
    alert('تم إضافة الطبيب بنجاح! سيتم مراجعة الطلب من قبل المسؤول.');
    
    // إعادة تعيين النموذج
    document.getElementById('doctorForm').reset();
    
    // إذا كان المستخدم مسؤولاً، اعرض الطبيب فوراً
    if (isAdmin()) {
        newDoctor.status = "approved";
        saveDoctors();
        renderDoctors();
    }
}

// إدارة نموذج الاتصال
function handleContactForm(e) {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سنرد على رسالتك في أقرب وقت.');
    e.target.reset();
}

// تحريك الأرقام في قسم الإحصائيات
function setupCountAnimation() {
    const counters = document.querySelectorAll('.count');
    const speed = 200;
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = Math.ceil(target / speed);
        
        if (count < target) {
            counter.innerText = Math.min(count + increment, target);
            setTimeout(() => setupCountAnimation(), 1);
        }
    });
}

// التحقق إذا كان المستخدم مسؤولاً (وهمي للتوضيح)
function isAdmin() {
    return false; // في التطبيق الحقيقي، يتم التحقق من صلاحية المستخدم
}

// للوصول إلى هذه الوظائف من وحدة التحكم
window.filterDoctors = filterDoctors;
window.addNewDoctor = addNewDoctor;