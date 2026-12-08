const fs=require('fs');
const p='index.html';
let s=fs.readFileSync(p,'utf8');
const old = `            <div class="info-card">
              <h3>Informasi Kontak</h3>
              <ul class="info-list">
                <li>Dusun Jarak Ijo, Ngadas, Kec. Poncokusumo, Kab. Malang, Jawa Timur 65157 (dekat Simpang Jemplang)</li>
                <li>08113038084</li>
                <li>bromohillside360@gmail.com</li>
                <li>@bromo.hillside</li>
                <li>Cafe: Weekday 07.00\u201317.00 \u00b7 Weekend 04.00\u201317.00 WIB</li>
                <li>Penginapan (Suite): buka 24 jam</li>
              </ul>
            </div>
            <div class="contact-actions">
              <a class="btn btn-primary contact-map-btn"
                href="https://www.google.com/maps?q=Bromo+Hillside+Ngadas+Poncokusumo+Malang"
                target="_blank" rel="noopener noreferrer">
                Buka di Google Maps <span aria-hidden="true">\u2197</span>
              </a>
              <div class="contact-socials" aria-label="Kontak cepat">
                <a class="contact-social" href="https://wa.me/628113038084" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Bromo Hillside">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.12.55 4.19 1.6 6.02L0 24l6.13-1.6A11.95 11.95 0 0 0 12.01 24h.01c6.61 0 11.99-5.38 11.99-12 0-3.2-1.25-6.21-3.49-8.52ZM12.02 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.64.95.97-3.55-.24-.37A9.86 9.86 0 0 1 2.2 12c0-5.42 4.41-9.82 9.83-9.82 2.62 0 5.09 1.02 6.94 2.88a9.75 9.75 0 0 1 2.87 6.95c0 5.42-4.41 9.8-9.82 9.8Zm5.39-7.35c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.46-1.73-1.63-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.59-.91-2.18-.24-.58-.49-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.35Z"/></svg>
                </a>
                <a class="contact-social" href="mailto:bromohillside360@gmail.com" aria-label="Email Bromo Hillside">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5.33-8-5.33V6l8 5.33L20 6v2.2Z"/></svg>
                </a>
                <a class="contact-social" href="https://www.instagram.com/bromo.hillside/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Bromo Hillside">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm10.5 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>
                </a>
              </div>
            </div>`;
const neu = `            <div class="info-card">
              <h3>Informasi Kontak</h3>
              <ul class="info-list info-list--icons">
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg></span>
                  <span>Dusun Jarak Ijo, Ngadas, Kec. Poncokusumo, Kab. Malang, Jawa Timur 65157 (dekat Simpang Jemplang)</span>
                </li>
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.12.55 4.19 1.6 6.02L0 24l6.13-1.6A11.95 11.95 0 0 0 12.01 24h.01c6.61 0 11.99-5.38 11.99-12 0-3.2-1.25-6.21-3.49-8.52ZM12.02 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.64.95.97-3.55-.24-.37A9.86 9.86 0 0 1 2.2 12c0-5.42 4.41-9.82 9.83-9.82 2.62 0 5.09 1.02 6.94 2.88a9.75 9.75 0 0 1 2.87 6.95c0 5.42-4.41 9.8-9.82 9.8Zm5.39-7.35c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.46-1.73-1.63-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.59-.91-2.18-.24-.58-.49-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.35Z"/></svg></span>
                  <a class="info-link" href="https://wa.me/628113038084" target="_blank" rel="noopener noreferrer">08113038084</a>
                </li>
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5.33-8-5.33V6l8 5.33L20 6v2.2Z"/></svg></span>
                  <a class="info-link" href="mailto:bromohillside360@gmail.com">bromohillside360@gmail.com</a>
                </li>
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm10.5 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg></span>
                  <a class="info-link" href="https://www.instagram.com/bromo.hillside/" target="_blank" rel="noopener noreferrer">@bromo.hillside</a>
                </li>
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 11h4v-2h-3V7h-2v6Z"/></svg></span>
                  <span>Cafe: Weekday 07.00\u201317.00 \u00b7 Weekend 04.00\u201317.00 WIB</span>
                </li>
                <li>
                  <span class="info-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 3 2 12h2v8h6v-5h4v5h6v-8h2L12 3Z"/></svg></span>
                  <span>Penginapan (Suite): buka 24 jam</span>
                </li>
              </ul>
            </div>
            <div class="contact-actions">
              <a class="btn btn-primary contact-map-btn"
                href="https://www.google.com/maps?q=Bromo+Hillside+Ngadas+Poncokusumo+Malang"
                target="_blank" rel="noopener noreferrer">
                Buka di Google Maps <span aria-hidden="true">\u2197</span>
              </a>
            </div>`;
if(!s.includes(old)){ console.log('NOT FOUND'); process.exit(1); }
fs.writeFileSync(p, s.replace(old, neu), 'utf8');
console.log('ok');
