import { useEffect, useState } from 'react';
import { Check, Eye, EyeOff, KeyRound, Save, Store } from 'lucide-react';
import { Spinner } from '../../components/Loader';
import { WhatsAppIcon } from '../../components/Icons';
import { useSettings } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../lib/api';
import { digits } from '../../lib/format';

const EMPTY_PASSWORDS = { currentPassword: '', newPassword: '', confirm: '' };

export default function AdminSettings() {
  const { settings, refresh } = useSettings();
  const { push } = useToast();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [passwords, setPasswords] = useState(EMPTY_PASSWORDS);
  const [pwBusy, setPwBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await api('/settings', { method: 'PUT', body: form, auth: true });
      await refresh();
      push('Store details saved. The storefront is updated.');
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    if (passwords.newPassword.length < 8) {
      push('Your new password needs at least 8 characters.', 'error');
      return;
    }
    if (passwords.newPassword !== passwords.confirm) {
      push('The new passwords do not match.', 'error');
      return;
    }
    setPwBusy(true);
    try {
      await api('/auth/password', {
        method: 'PUT',
        body: {
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
        },
        auth: true,
      });
      push('Password updated. Keep it somewhere safe.');
      setPasswords(EMPTY_PASSWORDS);
    } catch (err) {
      push(err.message, 'error');
    } finally {
      setPwBusy(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <div>
          <p className="eyebrow">The house details</p>
          <h2>Store settings</h2>
          <p className="admin-page__sub">
            Everything here appears across the storefront — WhatsApp, calls, hours and
            the announcement ribbon.
          </p>
        </div>
      </div>

      <form className="settings-grid" onSubmit={save}>
        <div className="settings-main">
          <section className="panel settings-panel">
            <header className="panel__head">
              <div>
                <p className="eyebrow">Identity</p>
                <h3>The house</h3>
              </div>
              <Store size={18} strokeWidth={1.2} className="panel__icon" />
            </header>
            <div className="admin-form__grid">
              <label className="field">
                <span>Store name</span>
                <input
                  type="text"
                  value={form.storeName || ''}
                  onChange={(event) => set('storeName', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Tagline</span>
                <input
                  type="text"
                  value={form.tagline || ''}
                  onChange={(event) => set('tagline', event.target.value)}
                />
              </label>
            </div>
            <div className="admin-form__grid">
              <label className="field">
                <span>Established</span>
                <input
                  type="text"
                  value={form.established || ''}
                  onChange={(event) => set('established', event.target.value)}
                  placeholder="2016"
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email || ''}
                  onChange={(event) => set('email', event.target.value)}
                />
              </label>
            </div>
            <label className="field">
              <span>Announcement ribbon</span>
              <textarea
                rows={2}
                value={form.announcement || ''}
                onChange={(event) => set('announcement', event.target.value)}
                placeholder="Leave blank to hide the ribbon."
              />
            </label>
          </section>

          <section className="panel settings-panel">
            <header className="panel__head">
              <div>
                <p className="eyebrow">Contact</p>
                <h3>WhatsApp &amp; calls</h3>
              </div>
              <WhatsAppIcon size={19} />
            </header>
            <div className="admin-form__grid">
              <label className="field">
                <span>WhatsApp number</span>
                <input
                  type="text"
                  value={form.whatsapp || ''}
                  onChange={(event) => set('whatsapp', event.target.value)}
                  placeholder="923001234567"
                />
                <small>International format, digits only — no + or spaces.</small>
              </label>
              <label className="field">
                <span>Phone number (display)</span>
                <input
                  type="text"
                  value={form.phone || ''}
                  onChange={(event) => set('phone', event.target.value)}
                  placeholder="+92 300 1234567"
                />
                <small>Shown to customers and used for the call button.</small>
              </label>
            </div>
            <div className="contact-preview">
              <span className="contact-preview__label">Customer preview</span>
              <a
                href={`https://wa.me/${digits(form.whatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="contact-preview__btn contact-preview__btn--wa"
              >
                <WhatsAppIcon size={14} /> WhatsApp
              </a>
              <a href={`tel:${form.phone || ''}`} className="contact-preview__btn">
                {form.phone || 'Add a phone number'}
              </a>
            </div>
          </section>

          <section className="panel settings-panel">
            <header className="panel__head">
              <div>
                <p className="eyebrow">The atelier</p>
                <h3>Visit &amp; hours</h3>
              </div>
            </header>
            <label className="field">
              <span>Address</span>
              <input
                type="text"
                value={form.address || ''}
                onChange={(event) => set('address', event.target.value)}
              />
            </label>
            <div className="admin-form__grid">
              <label className="field">
                <span>Opening hours</span>
                <input
                  type="text"
                  value={form.hours || ''}
                  onChange={(event) => set('hours', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Maps link</span>
                <input
                  type="url"
                  value={form.mapUrl || ''}
                  onChange={(event) => set('mapUrl', event.target.value)}
                />
              </label>
            </div>
            <div className="admin-form__grid">
              <label className="field">
                <span>Instagram URL</span>
                <input
                  type="url"
                  value={form.instagram || ''}
                  onChange={(event) => set('instagram', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Facebook URL (optional)</span>
                <input
                  type="url"
                  value={form.facebook || ''}
                  onChange={(event) => set('facebook', event.target.value)}
                />
              </label>
            </div>
          </section>

          <button type="submit" className="btn btn--gold settings-save" disabled={saving}>
            {saving ? <Spinner size={16} /> : <Save size={15} strokeWidth={1.6} />}
            {saving ? 'Saving…' : 'Save store details'}
          </button>
        </div>

        <aside className="settings-side">
          <section className="panel settings-panel settings-panel--sticky">
            <header className="panel__head">
              <div>
                <p className="eyebrow">Security</p>
                <h3>Admin password</h3>
              </div>
              <KeyRound size={18} strokeWidth={1.2} className="panel__icon" />
            </header>
            <p className="settings-note">
              Change the password after your first sign-in. Your session stays active on
              this device.
            </p>
            <label className="field">
              <span>Current password</span>
              <input
                type="password"
                value={passwords.currentPassword}
                onChange={(event) =>
                  setPasswords({ ...passwords, currentPassword: event.target.value })
                }
                autoComplete="current-password"
              />
            </label>
            <label className="field">
              <span>New password</span>
              <div className="field__with-icon">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwords.newPassword}
                  onChange={(event) =>
                    setPasswords({ ...passwords, newPassword: event.target.value })
                  }
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="field__eye"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>
            <label className="field">
              <span>Confirm new password</span>
              <input
                type="password"
                value={passwords.confirm}
                onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })}
                autoComplete="new-password"
              />
            </label>
            <button
              type="button"
              className="btn btn--outline btn--sm settings-password-btn"
              onClick={changePassword}
              disabled={pwBusy}
            >
              {pwBusy ? <Spinner size={14} /> : <Check size={14} />}
              {pwBusy ? 'Updating…' : 'Update password'}
            </button>
          </section>

          <section className="panel settings-panel">
            <p className="eyebrow">A note on colours</p>
            <h3 className="settings-side__title">Make it yours</h3>
            <p className="settings-note">
              The entire palette lives in{' '}
              <code>client/src/styles/theme.css</code> under <code>:root</code> and{' '}
              <code>[data-theme="dark"]</code>. Change the gold, ivory or emerald once and
              every page follows.
            </p>
          </section>
        </aside>
      </form>
    </div>
  );
}
