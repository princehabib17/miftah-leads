import React, { useState, useRef } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  Globe,
  User,
  Building,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const Leads = () => {
  const { 
    prospects, 
    addProspect, 
    updateProspect, 
    deleteProspect, 
    exportProspectsToCSV, 
    importProspectsFromCSV,
    language 
  } = useRube()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProspect, setEditingProspect] = useState(null)
  const [newProspect, setNewProspect] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    language: 'en',
    status: 'new'
  })
  const fileInputRef = useRef(null)

  // Filter prospects
  const filteredProspects = prospects.filter(prospect => {
    const matchesSearch = !searchTerm || 
      prospect.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospect.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospect.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || prospect.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleAddProspect = (e) => {
    e.preventDefault()
    
    if (!newProspect.name || (!newProspect.phone && !newProspect.email)) {
      alert(language === 'ar' 
        ? 'يرجى إدخال الاسم ورقم الهاتف أو البريد الإلكتروني على الأقل' 
        : 'Please enter at least name and phone or email')
      return
    }

    const added = addProspect(newProspect)
    if (added) {
      setNewProspect({
        name: '',
        company: '',
        phone: '',
        email: '',
        language: 'en',
        status: 'new'
      })
      setShowAddForm(false)
    }
  }

  const handleUpdateProspect = (id, updates) => {
    updateProspect(id, updates)
    setEditingProspect(null)
  }

  const handleDeleteProspect = (id, name) => {
    const confirmed = window.confirm(
      language === 'ar' 
        ? `هل أنت متأكد من حذف العميل المحتمل "${name}"؟` 
        : `Are you sure you want to delete prospect "${name}"?`
    )
    if (confirmed) {
      deleteProspect(id)
    }
  }

  const handleExportCSV = () => {
    const csvData = exportProspectsToCSV()
    if (!csvData) {
      alert(language === 'ar' ? 'لا توجد بيانات للتصدير' : 'No data to export')
      return
    }

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `coldqualify-prospects-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleImportCSV = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const csvText = e.target.result
      const importCount = importProspectsFromCSV(csvText)
      
      if (importCount > 0) {
        alert(language === 'ar' 
          ? `تم استيراد ${importCount} عميل محتمل بنجاح!` 
          : `Successfully imported ${importCount} prospects!`)
      } else {
        alert(language === 'ar' 
          ? 'فشل في استيراد البيانات. يرجى التحقق من تنسيق الملف.' 
          : 'Failed to import data. Please check file format.')
      }
    }
    reader.readAsText(file)
    
    // Reset file input
    event.target.value = ''
  }

  const getStatusBadge = (status) => {
    const badges = {
      new: { 
        color: 'bg-blue-100 text-blue-800', 
        text: language === 'ar' ? 'جديد' : 'New',
        icon: Clock
      },
      contacted: { 
        color: 'bg-yellow-100 text-yellow-800', 
        text: language === 'ar' ? 'تم التواصل' : 'Contacted',
        icon: Phone
      },
      interested: { 
        color: 'bg-green-100 text-green-800', 
        text: language === 'ar' ? 'مهتم' : 'Interested',
        icon: CheckCircle
      },
      not_interested: { 
        color: 'bg-red-100 text-red-800', 
        text: language === 'ar' ? 'غير مهتم' : 'Not Interested',
        icon: AlertCircle
      }
    }
    
    const badge = badges[status] || badges.new
    const Icon = badge.icon
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {badge.text}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {language === 'ar' ? 'إدارة العملاء المحتملين' : 'Lead Management'}
          </h1>
          <p className="text-gray-600">
            {language === 'ar' 
              ? `إجمالي ${prospects.length} عميل محتمل` 
              : `Total ${prospects.length} prospects`
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleImportCSV}
            className="hidden"
          />
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary flex items-center space-x-2"
          >
            <Upload className="h-4 w-4" />
            <span>{language === 'ar' ? 'استيراد CSV' : 'Import CSV'}</span>
          </button>
          
          <button
            onClick={handleExportCSV}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>{language === 'ar' ? 'تصدير CSV' : 'Export CSV'}</span>
          </button>
          
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>{language === 'ar' ? 'إضافة عميل' : 'Add Prospect'}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={language === 'ar' ? 'البحث في العملاء المحتملين...' : 'Search prospects...'}
                className="pl-10 input-field"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field min-w-[150px]"
            >
              <option value="all">{language === 'ar' ? 'جميع الحالات' : 'All Status'}</option>
              <option value="new">{language === 'ar' ? 'جديد' : 'New'}</option>
              <option value="contacted">{language === 'ar' ? 'تم التواصل' : 'Contacted'}</option>
              <option value="interested">{language === 'ar' ? 'مهتم' : 'Interested'}</option>
              <option value="not_interested">{language === 'ar' ? 'غير مهتم' : 'Not Interested'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Add Prospect Form */}
      {showAddForm && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'إضافة عميل محتمل جديد' : 'Add New Prospect'}
          </h3>
          
          <form onSubmit={handleAddProspect} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'الاسم *' : 'Name *'}
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={newProspect.name}
                  onChange={(e) => setNewProspect({...newProspect, name: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'الشركة' : 'Company'}
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={newProspect.company}
                  onChange={(e) => setNewProspect({...newProspect, company: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
                </label>
                <input
                  type="tel"
                  className="input-field"
                  value={newProspect.phone}
                  onChange={(e) => setNewProspect({...newProspect, phone: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  className="input-field"
                  value={newProspect.email}
                  onChange={(e) => setNewProspect({...newProspect, email: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'اللغة' : 'Language'}
                </label>
                <select
                  className="input-field"
                  value={newProspect.language}
                  onChange={(e) => setNewProspect({...newProspect, language: e.target.value})}
                >
                  <option value="en">{language === 'ar' ? 'الإنجليزية' : 'English'}</option>
                  <option value="ar">{language === 'ar' ? 'العربية' : 'Arabic'}</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'الحالة' : 'Status'}
                </label>
                <select
                  className="input-field"
                  value={newProspect.status}
                  onChange={(e) => setNewProspect({...newProspect, status: e.target.value})}
                >
                  <option value="new">{language === 'ar' ? 'جديد' : 'New'}</option>
                  <option value="contacted">{language === 'ar' ? 'تم التواصل' : 'Contacted'}</option>
                  <option value="interested">{language === 'ar' ? 'مهتم' : 'Interested'}</option>
                  <option value="not_interested">{language === 'ar' ? 'غير مهتم' : 'Not Interested'}</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button type="submit" className="btn-primary">
                {language === 'ar' ? 'إضافة العميل' : 'Add Prospect'}
              </button>
              <button 
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary"
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Prospects Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'العميل' : 'Prospect'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'التواصل' : 'Contact'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'اللغة' : 'Language'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'الحالة' : 'Status'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'آخر تواصل' : 'Last Contact'}
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {language === 'ar' ? 'الإجراءات' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProspects.map((prospect) => (
                <tr key={prospect.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-500" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {prospect.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Building className="h-3 w-3 mr-1" />
                          {prospect.company || 'No company'}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      {prospect.phone && (
                        <div className="text-sm text-gray-900 flex items-center">
                          <Phone className="h-3 w-3 mr-2 text-gray-400" />
                          {prospect.phone}
                        </div>
                      )}
                      {prospect.email && (
                        <div className="text-sm text-gray-500 flex items-center">
                          <Mail className="h-3 w-3 mr-2 text-gray-400" />
                          {prospect.email}
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Globe className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-sm text-gray-900 uppercase">
                        {prospect.language}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(prospect.status)}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {prospect.lastContact ? (
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(prospect.lastContact).toLocaleDateString()}
                      </div>
                    ) : (
                      <span>{language === 'ar' ? 'لم يتم التواصل' : 'Never contacted'}</span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => setEditingProspect(prospect)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProspect(prospect.id, prospect.name)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredProspects.length === 0 && (
            <div className="text-center py-12">
              <User className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {language === 'ar' ? 'لا يوجد عملاء محتملين' : 'No prospects found'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {language === 'ar' 
                  ? 'ابدأ بإضافة عميل محتمل جديد' 
                  : 'Get started by adding a new prospect'
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingProspect && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {language === 'ar' ? 'تعديل العميل المحتمل' : 'Edit Prospect'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'ar' ? 'الحالة' : 'Status'}
                </label>
                <select
                  className="input-field"
                  value={editingProspect.status}
                  onChange={(e) => setEditingProspect({...editingProspect, status: e.target.value})}
                >
                  <option value="new">{language === 'ar' ? 'جديد' : 'New'}</option>
                  <option value="contacted">{language === 'ar' ? 'تم التواصل' : 'Contacted'}</option>
                  <option value="interested">{language === 'ar' ? 'مهتم' : 'Interested'}</option>
                  <option value="not_interested">{language === 'ar' ? 'غير مهتم' : 'Not Interested'}</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleUpdateProspect(editingProspect.id, { 
                    status: editingProspect.status,
                    lastContact: new Date().toISOString()
                  })}
                  className="btn-primary"
                >
                  {language === 'ar' ? 'حفظ' : 'Save'}
                </button>
                <button
                  onClick={() => setEditingProspect(null)}
                  className="btn-secondary"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Leads