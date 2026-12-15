import { L, type Lang } from '@/lib/i18n';

export function Integrations({ lang }: { lang: Lang }) {
  return (
    <section className="section sec-auto" id="integrasi" aria-labelledby="integrasi-h">
      <div className="wrap">
        <div className="center-head">
          <span className="pill-label">{L(lang, "Integrasi", "Integrations")}</span>
          <h2 id="integrasi-h">{L(lang, "Terhubung lewat email, HTTP, dan webhook", "Connected through email, HTTP, and webhooks")}</h2>
          <p>
            {L(lang, "Panggil API layanan lain lewat HTTP Request, terima data lewat webhook dan formulir publik. Kredensial terenkripsi; rahasia tidak pernah kembali ke browser dan tidak pernah masuk ke data workflow.", "Call other services’ APIs with HTTP Request; take data in through webhooks and public forms. Credentials are encrypted; secrets never return to the browser and never appear in workflow data.")}
          </p>
        </div>
        <div className="int-board">
          <span className="int-hub" aria-hidden="true">
            <svg className="int-hub__mark" viewBox="0 0 364.51 202.79" fill="currentColor" aria-hidden="true">
              <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
              <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
              <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
            </svg>
          </span>
          <ul className="int-grid">
            <li><span className="itile2"><img data-icon="ui:mail" src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</li>
            <li><span className="itile2"><img data-icon="resend" src="/assets/icons/resend.svg" alt="" /></span>Resend</li>
            <li>
              <span className="itile2"><img data-icon="ui:globe" src="/assets/icons/ui-globe.svg" alt="" /></span>
              HTTP Request
            </li>
            <li>
              <span className="itile2"><img data-icon="ui:webhook" src="/assets/icons/ui-webhook.svg" alt="" /></span>
              Webhook
            </li>
            <li>
              <span className="itile2"><img data-icon="ui:clipboard-list" src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
              {L(lang, "Formulir publik + QR", "Public forms + QR")}
            </li>
            <li>
              <span className="itile2"><img data-icon="ui:clock" src="/assets/icons/ui-clock.svg" alt="" /></span>
              {L(lang, "Jadwal", "Schedules")}
            </li>
            <li>
              <span className="itile2"><img data-icon="ui:table" src="/assets/icons/ui-table.svg" alt="" /></span>
              {L(lang, "Impor & ekspor CSV", "CSV import & export")}
            </li>
            <li>
              <span className="itile2"><img data-icon="ui:inbox" src="/assets/icons/ui-inbox.svg" alt="" /></span>
              {L(lang, "Notifikasi", "Notifications")}
            </li>
          </ul>
          <div className="int-marquee" aria-hidden="true">
            <div className="mq-row" data-pop="">
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-mail.svg" alt="" /></span>Email SMTP</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/resend.svg" alt="" /></span>Resend</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-globe.svg" alt="" /></span>HTTP Request</span>
              <span className="mq-item"><span className="itile2"><img src="/assets/icons/ui-webhook.svg" alt="" /></span>Webhook</span>
            </div>
            <div className="mq-row mq-row--rev" data-pop="">
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clipboard-list.svg" alt="" /></span>
                {L(lang, "Formulir publik + QR", "Public forms + QR")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-clock.svg" alt="" /></span>
                {L(lang, "Jadwal", "Schedules")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-table.svg" alt="" /></span>
                {L(lang, "Impor & ekspor CSV", "CSV import & export")}
              </span>
              <span className="mq-item">
                <span className="itile2"><img src="/assets/icons/ui-inbox.svg" alt="" /></span>
                {L(lang, "Notifikasi", "Notifications")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
