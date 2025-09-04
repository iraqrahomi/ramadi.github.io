// تهيئة لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    loadDoctorsForAdmin();
    setupAdminEventListeners();
});

// تحميل بيانات الأطباء للإدارة
function loadDoctorsForAdmin() {
    const savedDoctors = localStorage.getItem('ramadiDoctors');
    if (savedDoctors) {
        window.doctors = JSON.parse(savedDoctors);
        updateStats();
        renderDoctorsForAdmin();
    } else {
        window.doctors = [];
        document.getElementById('adminDoctorsList').innerHTML = 
            '<tr><td colspan="5" style="text-align: center;">لا توجد بيانات</td></tr>';
    }
}

// تحديث الإحصائيات
function updateStats() {
    const total = window.doctors.length;
    const pending = window.doctors.filter(d => d.status === 'pending').length;
    const approved = window.doctors.filter(d => d.status === 'approved').length;
    const deleted = window.doctors.filter(d => d.status === 'deleted').length;
    
    document.getElementById('totalDoctors').textContent = total;
    document.getElementById('pendingDoctors').textContent = pending;
    document.getElementById('approvedDoctors').textContent = approved;
    document.getElementById('deletedDoctors').textContent = deleted;
}

// إعداد مستمعي الأحداث في لوحة التحكم
function setupAdminEventListeners() {
    // البحث في الجدول
    document.getElementById('adminSearch').addEventListener('input', filterAdminDoctors);
    
    // أزرار التصفية
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            filterAdminDoctors();
        });
    });
}

// تصفية الأطباء في لوحة التحكم
function filterAdminDoctors() {
    const searchText = document.getElementById('adminSearch').value.toLowerCase();
    const filterType = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    
    let filteredDoctors = window.doctors;
    
    // تطبيق تصفية النوع
    if (filterType !== 'all') {
        filteredDoctors = filteredDoctors.filter(doctor => doctor.status === filterType);
    }
    
    // تطبيق تصفية البحث
    if (searchText) {
        filteredDoctors = filteredDoctors.filter(doctor => 
            doctor.name.toLowerCase().includes(searchText) || 
            doctor.specialty.toLowerCase().includes(searchText)
        );
    }
    
    renderDoctorsForAdmin(filteredDoctors);
}

// عرض الأطباء في جدول الإدارة
function renderDoctorsForAdmin(doctorsList = null) {
    const doctorsToRender = doctorsList || window.doctors;
    const container = document.getElementById('adminDoctorsList');
    
    if (doctorsToRender.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="text-align: center;">لا توجد نتائج</td></tr>';
        return;
    }
    
    container.innerHTML = doctorsToRender.map(doctor => `
        <tr>
            <td>${doctor.name}</td>
            <td>${doctor.specialty}</td>
            <td>${doctor.phone}</td>
            <td><span class="status status-${doctor.status}">${getStatusText(doctor.status)}</span></td>
            <td>
                <div class="action-buttons">
                    ${doctor.status !== 'approved' ? 
                        `<button class="btn btn-approve" onclick="approveDoctor(${doctor.id})">
                            <i class="fas fa-check"></i> موافقة
                         </button>` : ''
                    }
                    <button class="btn btn-edit" onclick="openEditModal(${doctor.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-delete" onclick="deleteDoctor(${doctor.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statusMap = {
        'pending': 'في الانتظار',
        'approved': 'تمت الموافقة',
        'deleted': 'تم الحذف'
    };
    return statusMap[status] || status;
}

// الموافقة على طبيب
function approveDoctor(id) {
    const doctorIndex = window.doctors.findIndex(d => d.id === id);
    if (doctorIndex !== -1) {
        window.doctors[doctorIndex].status = 'approved';
        saveDoctors();
        updateStats();
        renderDoctorsForAdmin();
        alert('تم الموافقة على الطبيب بنجاح');
    }
}

// فتح نموذج التعديل
function openEditModal(id) {
    const doctor = window.doctors.find(d => d.id === id);
    if (doctor) {
        document.getElementById('editId').value = doctor.id;
        document.getElementById('editName').value = doctor.name;
        document.getElementById('editSpecialty').value = doctor.specialty;
        document.getElementById('editPhone').value = doctor.phone;
        document.getElementById('editArea').value = doctor.area;
        document.getElementById('editAddress').value = doctor.address;
        document.getElementById('editAvailability').value = doctor.availability;
        document.getElementById('editStatus').value = doctor.status;
        
        document.getElementById('editModal').style.display = 'flex';
    }
}

// إغلاق نموذج التعديل
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// حفظ التغييرات على الطبيب
function saveDoctorChanges() {
    const id = parseInt(document.getElementById('editId').value);
    const doctorIndex = window.doctors.findIndex(d => d.id === id);
    
    if (doctorIndex !== -1) {
        window.doctors[doctorIndex] = {
            ...window.doctors[doctorIndex],
            name: document.getElementById('editName').value,
            specialty: document.getElementById('editSpecialty').value,
            phone: document.getElementById('editPhone').value,
            area: document.getElementById('editArea').value,
            address: document.getElementById('editAddress').value,
            availability: document.getElementById('editAvailability').value,
            status: document.getElementById('editStatus').value
        };
        
        saveDoctors();
        updateStats();
        renderDoctorsForAdmin();
        closeEditModal();
        alert('تم تحديث بيانات الطبيب بنجاح');
    }
}

// حذف طبيب
function deleteDoctor(id) {
    if (confirm('هل أنت متأكد من حذف هذا الطبيب؟')) {
        const doctorIndex = window.doctors.findIndex(d => d.id === id);
        if (doctorIndex !== -1) {
            window.doctors[doctorIndex].status = 'deleted';
            saveDoctors();
            updateStats();
            renderDoctorsForAdmin();
            alert('تم حذف الطبيب بنجاح');
        }
    }
}

// حفظ الأطباء في localStorage
function saveDoctors() {
    localStorage.setItem('ramadiDoctors', JSON.stringify(window.doctors));
}

// إغلاق النموذج عند النقر خارج المحتوى
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeEditModal();
    }
};