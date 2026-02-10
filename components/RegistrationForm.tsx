
import React, { useState } from 'react';

// Define the structure of a member
interface Member {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  district: string;
  age: string;
  role: string;
  message: string;
  date: string;
}

const RegistrationForm: React.FC = () => {
  // State for form data
  const [formData, setFormData] = useState<Omit<Member, 'id' | 'date'>>({
    fullName: '',
    email: '',
    phone: '',
    district: '',
    age: '',
    role: 'scout',
    message: ''
  });

  // State for storing the list of registered members (Simulated Database)
  const [members, setMembers] = useState<Member[]>([
    { id: '1', fullName: 'Baraka Juma', district: 'Tanga Jiji', role: 'scout', age: '14', phone: '0712345678', email: '', message: '', date: new Date().toLocaleDateString() },
    { id: '2', fullName: 'Amina Zahor', district: 'Muheza', role: 'volunteer', age: '24', phone: '0655112233', email: '', message: '', date: new Date().toLocaleDateString() },
    { id: '3', fullName: 'Godfrey Mushi', district: 'Lushoto', role: 'parent', age: '45', phone: '0788990011', email: '', message: '', date: new Date().toLocaleDateString() }
  ]);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [viewMode, setViewMode] = useState<'form' | 'list'>('form');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call and saving data
    setTimeout(() => {
      if (editingId) {
        // UPDATE EXISTING MEMBER
        setMembers(prev => prev.map(member => 
          member.id === editingId 
            ? { ...member, ...formData } 
            : member
        ));
        setEditingId(null);
      } else {
        // CREATE NEW MEMBER
        const newMember: Member = { 
          ...formData, 
          id: Date.now().toString(), 
          date: new Date().toLocaleDateString() 
        };
        setMembers(prev => [newMember, ...prev]);
      }
      
      setStatus('success');
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        district: '',
        age: '',
        role: 'scout',
        message: ''
      });
    }, 1500);
  };

  const handleEdit = (member: Member) => {
    setFormData({
      fullName: member.fullName,
      email: member.email,
      phone: member.phone,
      district: member.district,
      age: member.age,
      role: member.role,
      message: member.message
    });
    setEditingId(member.id);
    setViewMode('form');
    setStatus('idle');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Una uhakika unataka kufuta mwanachama huyu?')) {
      setMembers(prev => prev.filter(m => m.id !== id));
      // If we were editing this user, cancel edit mode
      if (editingId === id) {
        handleCancelEdit();
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
        fullName: '',
        email: '',
        phone: '',
        district: '',
        age: '',
        role: 'scout',
        message: ''
    });
    setStatus('idle');
  };

  const getRoleBadge = (role: string) => {
    switch(role) {
      case 'scout': return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold">Skauti</span>;
      case 'volunteer': return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold">Kujitolea</span>;
      case 'parent': return <span className="bg-stone-200 text-stone-800 text-xs px-2 py-1 rounded-full font-bold">Mzazi/Mlezi</span>;
      default: return role;
    }
  };

  return (
    <section id="join" className="py-24 bg-green-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block bg-yellow-500 text-green-900 font-bold px-4 py-1 rounded-full text-sm mb-4 animate-bounce">
            JIUNGE NASI
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Kuwa Mwanachama</h2>
          <p className="text-green-100 text-lg max-w-2xl mx-auto mb-8">
            Jaza fomu ili kujiunga, au tazama orodha ya wanachama wetu wapya.
          </p>

          {/* Toggle Buttons */}
          <div className="flex justify-center gap-4 bg-green-800/50 p-2 rounded-2xl inline-flex backdrop-blur-sm">
            <button 
              onClick={() => { setViewMode('form'); setStatus('idle'); }}
              className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 ${viewMode === 'form' ? 'bg-white text-green-900 shadow-lg' : 'text-green-200 hover:text-white hover:bg-green-700'}`}
            >
              {editingId ? 'Hariri Taarifa' : 'Jaza Fomu'}
            </button>
            <button 
              onClick={() => { setViewMode('list'); setStatus('idle'); }}
              className={`px-6 py-2 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${viewMode === 'list' ? 'bg-white text-green-900 shadow-lg' : 'text-green-200 hover:text-white hover:bg-green-700'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Ona Waliojisajili <span className="bg-yellow-500 text-green-900 text-xs px-2 py-0.5 rounded-full ml-1">{members.length}</span>
            </button>
          </div>
        </div>

        <div className="bg-white text-stone-900 rounded-3xl shadow-2xl p-8 md:p-12 min-h-[500px]">
          
          {/* VIEW: MEMBER LIST */}
          {viewMode === 'list' ? (
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-black text-green-900 mb-6 flex items-center gap-2">
                <span className="bg-green-100 p-2 rounded-lg">
                   <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                </span>
                Orodha ya Wanachama ({members.length})
              </h3>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-stone-200">
                  <thead className="bg-green-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider">Jina Kamili</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider">Wilaya</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider">Nafasi</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider">Umri</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-green-800 uppercase tracking-wider text-center">Matendo</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-stone-200">
                    {members.map((member) => (
                      <tr key={member.id} className="hover:bg-green-50/50 transition duration-150 group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-bold text-stone-900">{member.fullName}</div>
                          <div className="text-xs text-stone-500">{member.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-stone-700">{member.district || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getRoleBadge(member.role)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                          {member.age}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                          <div className="flex items-center justify-center space-x-2 opacity-80 sm:opacity-100 transition-opacity">
                            <button 
                              onClick={() => handleEdit(member)}
                              className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-2 rounded-lg transition shadow-sm"
                              title="Hariri Taarifa"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button 
                              onClick={() => handleDelete(member.id)}
                              className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-lg transition shadow-sm"
                              title="Futa Mwanachama"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {members.length === 0 && (
                <div className="text-center py-12 text-stone-500">
                  Hakuna wanachama waliojisajili bado. Kuwa wa kwanza!
                </div>
              )}

              <div className="mt-8 text-center">
                 <button onClick={() => { setViewMode('form'); setStatus('idle'); }} className="text-green-700 font-bold hover:underline text-sm">
                    Rudi Kwenye Fomu ya Kujisajili
                 </button>
              </div>
            </div>
          ) : (
            /* VIEW: FORM */
            status === 'success' ? (
              <div className="text-center py-16 animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-green-900 mb-4">Hongera!</h3>
                <p className="text-lg text-stone-600 mb-8">
                  {editingId ? "Taarifa zimesasishwa kikamilifu." : "Maombi yako yamepokelewa kikamilifu. Tumeongeza jina lako kwenye orodha yetu."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => { setStatus('idle'); setViewMode('list'); }}
                    className="bg-green-800 hover:bg-green-900 text-white font-bold py-3 px-8 rounded-xl transition duration-300"
                  >
                    Ona Orodha
                  </button>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="bg-yellow-500 hover:bg-yellow-600 text-green-900 font-bold py-3 px-8 rounded-xl transition duration-300"
                  >
                    {editingId ? "Endelea Kuhariri" : "Sajili Mwingine"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up relative">
                
                {editingId && (
                    <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-xl mb-4 flex justify-between items-center">
                        <span className="font-semibold text-sm flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                            Unahariri taarifa za: {formData.fullName}
                        </span>
                        <button type="button" onClick={handleCancelEdit} className="text-xs bg-blue-200 hover:bg-blue-300 px-3 py-1 rounded-lg transition font-bold">
                            Ghairi
                        </button>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-sm font-bold text-stone-700">Jina Kamili</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50"
                      placeholder="Mfano: Juma H. Juma"
                    />
                  </div>

                  {/* Age */}
                  <div className="space-y-2">
                    <label htmlFor="age" className="block text-sm font-bold text-stone-700">Umri (Miaka)</label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      required
                      min="5"
                      max="99"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50"
                      placeholder="Mfano: 14"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-bold text-stone-700">Namba ya Simu</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50"
                      placeholder="07XX XXX XXX"
                    />
                  </div>

                  {/* Email (Optional) */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-bold text-stone-700">Barua Pepe (Ikihitajika)</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50"
                      placeholder="juma@mfano.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                   {/* District Selection */}
                   <div className="space-y-2">
                    <label htmlFor="district" className="block text-sm font-bold text-stone-700">Wilaya Unayoishi</label>
                    <select
                      id="district"
                      name="district"
                      required
                      value={formData.district}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50 appearance-none"
                    >
                      <option value="">Chagua Wilaya</option>
                      <option value="Tanga Jiji">Tanga Jiji</option>
                      <option value="Muheza">Muheza</option>
                      <option value="Korogwe">Korogwe</option>
                      <option value="Lushoto">Lushoto</option>
                      <option value="Pangani">Pangani</option>
                      <option value="Handeni">Handeni</option>
                      <option value="Kilindi">Kilindi</option>
                      <option value="Mkinga">Mkinga</option>
                      <option value="Bumbuli">Bumbuli</option>
                    </select>
                  </div>

                  {/* Role Selection */}
                  <div className="space-y-2">
                    <label htmlFor="role" className="block text-sm font-bold text-stone-700">Unajiunga Kama</label>
                    <select
                      id="role"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50 appearance-none"
                    >
                      <option value="scout">Skauti (Kijana/Mtoto)</option>
                      <option value="volunteer">Kiongozi wa Kujitolea</option>
                      <option value="parent">Mzazi/Mlezi</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-bold text-stone-700">Maelezo ya Ziada</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition bg-stone-50"
                    placeholder="Tuambie kwa ufupi kwanini unapenda kujiunga na Skauti..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={`w-full font-bold py-4 px-6 rounded-xl shadow-lg transform active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${editingId ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-green-700 hover:bg-green-800 text-white'}`}
                  >
                    {status === 'submitting' ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {editingId ? 'Inahifadhi Mabadiliko...' : 'Inatuma Maombi...'}
                      </>
                    ) : (
                      <>
                        {editingId ? 'HIFADHI MABADILIKO' : 'TUMA MAOMBI'}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-center text-xs text-stone-500 mt-4">
                  * Taarifa zako zitatunzwa kwa siri na kutumika kwa shughuli za kiskauti pekee.
                </p>
              </form>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
