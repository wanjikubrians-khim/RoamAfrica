import { updateSiteSettingsAction } from "@/app/actions/admin";
import { getSiteSettings } from "@/lib/data";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-savannah">
          Site Settings
        </h1>
        <p className="mt-1 text-sm text-slate-warm">
          Update company contact details, WhatsApp number, homepage hero media,
          and announcement banner.
        </p>
      </div>

      <form
        action={updateSiteSettingsAction}
        className="space-y-6 rounded-2xl border border-border-light bg-alabaster p-6 shadow-sm"
      >
        <input type="hidden" name="id" value={settings.id} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Company Name
            </label>
            <input
              name="company_name"
              defaultValue={settings.company_name}
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Tagline
            </label>
            <input
              name="tagline"
              defaultValue={settings.tagline}
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-ink">Phone</label>
            <input
              name="phone"
              defaultValue={settings.phone}
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Email</label>
            <input
              name="email"
              type="email"
              defaultValue={settings.email}
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              WhatsApp Number (digits only)
            </label>
            <input
              name="whatsapp_number"
              defaultValue={settings.whatsapp_number}
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink">
            Business Address
          </label>
          <input
            name="address"
            defaultValue={settings.address}
            className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
          />
        </div>

        <div className="border-t border-border-light pt-5">
          <h2 className="font-display text-2xl font-semibold text-savannah">
            Homepage Hero
          </h2>
          <div className="mt-4 space-y-4">
            <input
              name="hero_headline"
              defaultValue={settings.hero_config.headline}
              placeholder="Hero Headline"
              className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
            <textarea
              name="hero_subheadline"
              rows={2}
              defaultValue={settings.hero_config.subheadline}
              placeholder="Hero Subheadline"
              className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
            <input
              name="hero_media_url"
              defaultValue={settings.hero_config.media_url}
              placeholder="Hero Image URL"
              className="w-full rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="border-t border-border-light pt-5">
          <h2 className="font-display text-2xl font-semibold text-savannah">
            Top Announcement Banner
          </h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                name="announcement_enabled"
                defaultChecked={settings.announcement_bar?.enabled}
              />
              <span>Show announcement bar across website</span>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="announcement_text"
                defaultValue={settings.announcement_bar?.text}
                placeholder="Announcement text"
                className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
              />
              <input
                name="announcement_link"
                defaultValue={settings.announcement_bar?.link_url}
                placeholder="Optional link URL (e.g. /packages?offer=true)"
                className="rounded-xl border border-border-light bg-ivory px-4 py-2.5 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-savannah px-6 py-3 text-sm font-semibold text-ivory hover:bg-canopy"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
