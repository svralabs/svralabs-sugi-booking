import React from 'react'
import AdminShell from '../../components/AdminShell.jsx'

export default function Settings() {
  React.useEffect(() => { document.title = 'Sugi Booking - Admin Settings' }, [])
  return (
    <AdminShell active="settings">
      <main className="flex-1 flex flex-col min-h-screen bg-surface relative">
        <div className="p-8 md:p-16 max-w-5xl mx-auto w-full">
          <div className="mb-16">
            <h2 className="font-headline text-4xl md:text-[3.5rem] font-bold text-on-surface tracking-tight leading-tight mb-4">Platform Settings</h2>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl">
              Configure global preferences, operational rules, and security protocols for the Sugi platform.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-32 flex flex-col gap-4">
                <a className="font-headline font-semibold text-primary pl-4 border-l-2 border-primary py-2" href="#general">General Info</a>
                <a className="font-headline font-medium text-on-surface-variant pl-4 border-l-2 border-transparent hover:border-surface-container-highest py-2 transition-colors" href="#booking-rules">Booking Rules</a>
                <a className="font-headline font-medium text-on-surface-variant pl-4 border-l-2 border-transparent hover:border-surface-container-highest py-2 transition-colors" href="#security">Account &amp; Security</a>
                <a className="font-headline font-medium text-on-surface-variant pl-4 border-l-2 border-transparent hover:border-surface-container-highest py-2 transition-colors" href="#notifications">Notifications</a>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-24">
              <section className="scroll-mt-32" id="general">
                <div className="mb-8">
                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">General Info</h3>
                  <p className="font-body text-on-surface-variant text-sm">Fundamental identity details for the guest-facing platform.</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(85,99,71,0.02)] flex flex-col gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-sm font-medium text-on-surface-variant" htmlFor="site-name">Platform Name</label>
                    <input className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all w-full" id="site-name" type="text" defaultValue="Sugi Luxury Retreats" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-sm font-medium text-on-surface-variant" htmlFor="support-email">Primary Support Email</label>
                    <input className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all w-full" id="support-email" type="email" defaultValue="concierge@sugi.com" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label text-sm font-medium text-on-surface-variant">Brand Mark</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="col-span-1 bg-surface-container-low rounded-lg p-6 flex items-center justify-center border border-outline-variant/15 aspect-square">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-on-primary font-headline font-bold text-2xl">S</div>
                      </div>
                      <div className="col-span-2 bg-surface-container-low rounded-lg p-6 border border-outline-variant/15 border-dashed flex flex-col items-center justify-center text-center gap-2 hover:bg-surface-container-high transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-outline text-3xl mb-1">cloud_upload</span>
                        <p className="font-headline font-semibold text-on-surface text-sm">Replace Logo</p>
                        <p className="font-body text-xs text-on-surface-variant">SVG, PNG, or JPG (Max 2MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="scroll-mt-32" id="booking-rules">
                <div className="mb-8">
                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Booking Rules</h3>
                  <p className="font-body text-on-surface-variant text-sm">Define operational parameters for guest reservations and cancellations.</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(85,99,71,0.02)] flex flex-col gap-8">
                  <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                    <div className="flex flex-col">
                      <label className="font-headline font-semibold text-on-surface">Minimum Advance Booking</label>
                      <span className="font-body text-sm text-on-surface-variant mt-1">Require notice before arrival to prepare the property.</span>
                    </div>
                    <select className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all min-w-[160px]">
                      <option>24 Hours</option>
                      <option selected>48 Hours</option>
                      <option>72 Hours</option>
                      <option>1 Week</option>
                    </select>
                  </div>
                  <div className="w-full h-px bg-surface-container-high my-2" />
                  <div className="flex flex-col gap-4">
                    <label className="font-headline font-semibold text-on-surface">Default Cancellation Policy</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="relative flex flex-col p-6 cursor-pointer bg-surface-container-lowest border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-headline font-semibold text-on-surface">Flexible</span>
                          <div className="w-5 h-5 rounded-full border border-outline" />
                        </div>
                        <p className="font-body text-sm text-on-surface-variant">Full refund 1 day prior to arrival.</p>
                      </label>
                      <label className="relative flex flex-col p-6 cursor-pointer bg-surface-container-lowest rounded-xl transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-headline font-semibold text-primary">Moderate</span>
                          <div className="w-5 h-5 rounded-full border-primary border-[6px]" />
                        </div>
                        <p className="font-body text-sm text-on-surface-variant">Full refund 5 days prior to arrival.</p>
                        <div className="absolute inset-0 rounded-xl border-2 border-primary pointer-events-none" />
                      </label>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3 p-4 bg-tertiary-container rounded-lg border-l-4 border-tertiary">
                    <span className="material-symbols-outlined text-on-tertiary-container">info</span>
                    <p className="font-body text-sm text-on-tertiary-container font-medium">
                      Changing the default policy will not affect existing confirmed reservations.
                    </p>
                  </div>
                </div>
              </section>

              <section className="scroll-mt-32" id="security">
                <div className="mb-8">
                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Account &amp; Security</h3>
                  <p className="font-body text-on-surface-variant text-sm">Manage administrative access and authentication requirements.</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(85,99,71,0.02)] flex flex-col gap-8">
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <label className="font-headline font-semibold text-on-surface">Two-Factor Authentication (2FA)</label>
                      <span className="font-body text-sm text-on-surface-variant mt-1">Require additional verification for all admin logins.</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input checked className="sr-only peer" type="checkbox" value="" />
                      <div className="w-14 h-7 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface after:border-outline-variant after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary" />
                    </label>
                  </div>
                  <div className="w-full h-px bg-surface-container-high my-2" />
                  <div className="flex flex-col gap-4">
                    <h4 className="font-headline font-semibold text-on-surface">Change Administrator Password</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                      <div className="flex flex-col gap-2">
                        <label className="font-label text-sm font-medium text-on-surface-variant" htmlFor="current-pwd">Current Password</label>
                        <input className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all w-full" id="current-pwd" type="password" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-label text-sm font-medium text-on-surface-variant" htmlFor="new-pwd">New Password</label>
                        <input className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all w-full" id="new-pwd" type="password" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-label text-sm font-medium text-on-surface-variant" htmlFor="confirm-pwd">Confirm New Password</label>
                        <input className="bg-surface-container-low border border-transparent focus:border-primary/20 focus:bg-surface-container-lowest text-on-surface rounded-md px-4 py-3 font-body outline-none transition-all w-full" id="confirm-pwd" type="password" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <button className="bg-surface-container-highest text-on-surface font-headline font-semibold rounded-full px-6 py-3 hover:bg-surface-container-high transition-colors text-sm">
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <div className="sticky bottom-8 mt-8 flex justify-end z-20">
                <div className="bg-surface/90 backdrop-blur-xl p-4 rounded-full shadow-[0_20px_40px_rgba(85,99,71,0.06)] border border-outline-variant/10 flex items-center gap-4">
                  <span className="font-body text-sm text-on-surface-variant hidden sm:block mr-4">Unsaved changes in General Info</span>
                  <button className="font-headline font-medium text-on-surface-variant px-6 py-3 hover:bg-surface-container-low rounded-full transition-colors text-sm">Discard</button>
                  <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold rounded-full px-8 py-3 hover:scale-[1.02] transition-transform shadow-sm text-sm">Save Changes</button>
                </div>
              </div>
            </div>
          </div>
          <div className="h-32" />
        </div>
      </main>
    </AdminShell>
  )
}
