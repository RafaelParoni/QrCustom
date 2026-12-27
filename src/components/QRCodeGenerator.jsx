import { useState, useEffect } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download, Upload, X } from 'lucide-react';
import {
  generateEmail,
  generateVCard,
  generateWhatsApp,
  generateLocation,
  generateEvent,
  generateAppStore,
  generateWiFi,
  generatePix,
} from '../utils/qrCodeFormats';

const translations = {
  pt: {
    configLabel: '01 // Configuração',
    previewLabel: '02 // Preview',
    type: 'Tipo do QR Code',
    upload: 'Logo no Centro (Opcional)',
    btnUpload: 'Escolher Imagem',
    btnRemove: 'Remover',
    btnDownload: 'Baixar',
    logoActive: 'Logo aplicada',
    formatLabel: 'Formato da Imagem',
    resolutionLabel: 'Resolução',
    qualityLabel: 'Qualidade',
    vectorNote: 'Vetor escalável sem perda de qualidade',
    types: {
      url: 'URL',
      text: 'Texto',
      email: 'E-mail',
      vcard: 'VCard',
      whatsapp: 'WhatsApp',
      location: 'Localização',
      pix: 'Pix',
      event: 'Evento',
      appstore: 'App Store',
      wifi: 'Wi-Fi',
    },
    fields: {
      url: 'URL',
      text: 'Texto',
      emailTo: 'E-mail (Destinatário)',
      emailSubject: 'Assunto',
      emailBody: 'Mensagem',
      vcardFirst: 'Nome',
      vcardLast: 'Sobrenome',
      vcardPhone: 'Telefone',
      vcardEmail: 'E-mail',
      vcardCompany: 'Empresa',
      waPhone: 'Número (com DDI, ex: 5511999999999)',
      waText: 'Mensagem',
      locLat: 'Latitude',
      locLng: 'Longitude',
      pixKey: 'Chave Pix',
      pixName: 'Nome do Recebedor',
      pixCity: 'Cidade',
      pixAmount: 'Valor (Opcional)',
      eventTitle: 'Título do Evento',
      eventLoc: 'Local',
      eventStart: 'Início',
      eventEnd: 'Fim',
      appUrl: 'Link do App',
      wifiSsid: 'Nome da Rede (SSID)',
      wifiPass: 'Senha',
      wifiType: 'Segurança',
      wifiNone: 'Nenhuma',
      wifiHidden: 'Rede Oculta',
    },
  },
  en: {
    configLabel: '01 // Configuration',
    previewLabel: '02 // Preview',
    type: 'QR Code Type',
    upload: 'Center Logo (Optional)',
    btnUpload: 'Choose Image',
    btnRemove: 'Remove',
    btnDownload: 'Download',
    logoActive: 'Logo applied',
    formatLabel: 'Image Format',
    resolutionLabel: 'Resolution',
    qualityLabel: 'Quality',
    vectorNote: 'Scalable vector with lossless quality',
    types: {
      url: 'URL',
      text: 'Text',
      email: 'Email',
      vcard: 'VCard',
      whatsapp: 'WhatsApp',
      location: 'Location',
      pix: 'Pix',
      event: 'Event',
      appstore: 'App Store',
      wifi: 'Wi-Fi',
    },
    fields: {
      url: 'URL',
      text: 'Text',
      emailTo: 'Recipient Email',
      emailSubject: 'Subject',
      emailBody: 'Message',
      vcardFirst: 'First Name',
      vcardLast: 'Last Name',
      vcardPhone: 'Phone',
      vcardEmail: 'Email',
      vcardCompany: 'Company',
      waPhone: 'Phone Number (with country code)',
      waText: 'Message',
      locLat: 'Latitude',
      locLng: 'Longitude',
      pixKey: 'Pix Key',
      pixName: 'Recipient Name',
      pixCity: 'City',
      pixAmount: 'Amount (Optional)',
      eventTitle: 'Event Title',
      eventLoc: 'Location',
      eventStart: 'Start',
      eventEnd: 'End',
      appUrl: 'App Link',
      wifiSsid: 'Network Name (SSID)',
      wifiPass: 'Password',
      wifiType: 'Security',
      wifiNone: 'None',
      wifiHidden: 'Hidden Network',
    },
  },
  es: {
    configLabel: '01 // Configuración',
    previewLabel: '02 // Vista Previa',
    type: 'Tipo de QR Code',
    upload: 'Logo Central (Opcional)',
    btnUpload: 'Elegir Imagen',
    btnRemove: 'Eliminar',
    btnDownload: 'Descargar',
    logoActive: 'Logo aplicado',
    formatLabel: 'Formato de Imagen',
    resolutionLabel: 'Resolución',
    qualityLabel: 'Calidad',
    vectorNote: 'Vector escalable sin pérdida de calidad',
    types: {
      url: 'URL',
      text: 'Texto',
      email: 'Correo',
      vcard: 'VCard',
      whatsapp: 'WhatsApp',
      location: 'Ubicación',
      pix: 'Pix',
      event: 'Evento',
      appstore: 'App Store',
      wifi: 'Wi-Fi',
    },
    fields: {
      url: 'URL',
      text: 'Texto',
      emailTo: 'Correo (Destinatario)',
      emailSubject: 'Asunto',
      emailBody: 'Mensaje',
      vcardFirst: 'Nombre',
      vcardLast: 'Apellido',
      vcardPhone: 'Teléfono',
      vcardEmail: 'Correo',
      vcardCompany: 'Empresa',
      waPhone: 'Número (con código de país)',
      waText: 'Mensaje',
      locLat: 'Latitud',
      locLng: 'Longitud',
      pixKey: 'Clave Pix',
      pixName: 'Nombre del Receptor',
      pixCity: 'Ciudad',
      pixAmount: 'Monto (Opcional)',
      eventTitle: 'Título del Evento',
      eventLoc: 'Ubicación',
      eventStart: 'Inicio',
      eventEnd: 'Fin',
      appUrl: 'Enlace de la App',
      wifiSsid: 'Nombre de Red (SSID)',
      wifiPass: 'Contraseña',
      wifiType: 'Seguridad',
      wifiNone: 'Ninguna',
      wifiHidden: 'Red Oculta',
    },
  },
};

const FORMATS = [
  { id: 'png', label: 'PNG', ext: 'png', mime: 'image/png' },
  { id: 'jpeg', label: 'JPEG', ext: 'jpeg', mime: 'image/jpeg' },
  { id: 'webp', label: 'WEBP', ext: 'webp', mime: 'image/webp' },
  { id: 'svg', label: 'SVG', ext: 'svg', mime: 'image/svg+xml' },
];

const RESOLUTIONS = [256, 512, 1024, 2048];

export default function QRCodeGenerator({ lang }) {
  const [type, setType] = useState('url');
  const [finalContent, setFinalContent] = useState('https://rafaelparoni.dev');
  const [logoUrl, setLogoUrl] = useState('');
  const [imageFormat, setImageFormat] = useState('png');
  const [exportSize, setExportSize] = useState(1024);
  const [imageQuality, setImageQuality] = useState(90);

  const [formData, setFormData] = useState({
    url: 'https://rafaelparoni.dev',
    text: '',
    emailTo: '',
    emailSubject: '',
    emailBody: '',
    vcardFirst: '',
    vcardLast: '',
    vcardPhone: '',
    vcardEmail: '',
    vcardCompany: '',
    waPhone: '',
    waText: '',
    locLat: '',
    locLng: '',
    pixKey: '',
    pixName: '',
    pixCity: '',
    pixAmount: '',
    eventTitle: '',
    eventLoc: '',
    eventStart: '',
    eventEnd: '',
    appUrl: '',
    wifiSsid: '',
    wifiPass: '',
    wifiType: 'WPA',
    wifiHidden: false,
  });

  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: inputType === 'checkbox' ? checked : value,
    }));
  };

  useEffect(() => {
    let content = '';
    switch (type) {
      case 'url':
        content = formData.url;
        break;
      case 'text':
        content = formData.text;
        break;
      case 'email':
        content = generateEmail(formData.emailTo, formData.emailSubject, formData.emailBody);
        break;
      case 'vcard':
        content = generateVCard(
          formData.vcardFirst,
          formData.vcardLast,
          formData.vcardPhone,
          formData.vcardEmail,
          formData.vcardCompany
        );
        break;
      case 'whatsapp':
        content = generateWhatsApp(formData.waPhone, formData.waText);
        break;
      case 'location':
        content = generateLocation(formData.locLat, formData.locLng);
        break;
      case 'event':
        content = generateEvent(
          formData.eventTitle,
          formData.eventLoc,
          formData.eventStart,
          formData.eventEnd
        );
        break;
      case 'appstore':
        content = generateAppStore(formData.appUrl);
        break;
      case 'wifi':
        content = generateWiFi(
          formData.wifiSsid,
          formData.wifiPass,
          formData.wifiType,
          formData.wifiHidden
        );
        break;
      case 'pix':
        content = generatePix(
          formData.pixKey,
          formData.pixName,
          formData.pixCity,
          formData.pixAmount
        );
        break;
      default:
        content = formData.url;
    }
    setFinalContent(content);
  }, [type, formData]);

  const t = translations[lang] || translations.pt;
  const f = t.fields;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setLogoUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const activeFormat = FORMATS.find((item) => item.id === imageFormat) || FORMATS[0];
  const isLossy = imageFormat === 'jpeg' || imageFormat === 'webp';
  const isVector = imageFormat === 'svg';

  const handleDownload = () => {
    const typeName = type.toUpperCase();
    const filename = `${typeName}-QR-CUSTOM.${activeFormat.ext}`;

    if (isVector) {
      const svgEl = document.getElementById('qr-code-svg');
      if (!svgEl) return;
      const serializer = new XMLSerializer();
      const svgString = `<?xml version="1.0" encoding="UTF-8"?>\n${serializer.serializeToString(svgEl)}`;
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement('a');
      downloadLink.href = url;
      downloadLink.download = filename;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
      return;
    }

    const canvas = document.getElementById('qr-code-canvas');
    if (!canvas) return;
    const dataUrl = isLossy
      ? canvas.toDataURL(activeFormat.mime, imageQuality / 100)
      : canvas.toDataURL(activeFormat.mime);
    const downloadLink = document.createElement('a');
    downloadLink.href = dataUrl;
    downloadLink.download = filename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="qr-workspace animate-fade-in">
      {/* Configuration Panel */}
      <section className="panel">
        <div className="panel__header">
          <span className="panel__label">{t.configLabel}</span>
          <span className="panel__meta">{t.types[type]}</span>
        </div>

        <div className="type-selector">
          <span className="form-label--mono">{t.type}</span>
          <div className="type-selector__grid" role="tablist" aria-label={t.type}>
            {Object.entries(t.types).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={type === key}
                className={`type-pill ${type === key ? 'type-pill--active' : ''}`}
                onClick={() => setType(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-stack">
          {type === 'url' && (
            <div className="form-group">
              <label className="form-label" htmlFor="qr-url">{f.url}</label>
              <input
                id="qr-url"
                type="url"
                name="url"
                className="styled-input"
                value={formData.url}
                onChange={handleChange}
                placeholder="https://rafaelparoni.dev"
              />
            </div>
          )}

          {type === 'text' && (
            <div className="form-group">
              <label className="form-label" htmlFor="qr-text">{f.text}</label>
              <textarea
                id="qr-text"
                name="text"
                className="styled-input"
                rows="3"
                value={formData.text}
                onChange={handleChange}
                placeholder="..."
              />
            </div>
          )}

          {type === 'email' && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-email-to">{f.emailTo}</label>
                <input
                  id="qr-email-to"
                  type="email"
                  name="emailTo"
                  className="styled-input"
                  value={formData.emailTo}
                  onChange={handleChange}
                  placeholder="contato@exemplo.com"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-email-subject">{f.emailSubject}</label>
                <input
                  id="qr-email-subject"
                  type="text"
                  name="emailSubject"
                  className="styled-input"
                  value={formData.emailSubject}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-email-body">{f.emailBody}</label>
                <textarea
                  id="qr-email-body"
                  name="emailBody"
                  className="styled-input"
                  rows="3"
                  value={formData.emailBody}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {type === 'vcard' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-vcard-first">{f.vcardFirst}</label>
                  <input
                    id="qr-vcard-first"
                    type="text"
                    name="vcardFirst"
                    className="styled-input"
                    value={formData.vcardFirst}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-vcard-last">{f.vcardLast}</label>
                  <input
                    id="qr-vcard-last"
                    type="text"
                    name="vcardLast"
                    className="styled-input"
                    value={formData.vcardLast}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-vcard-phone">{f.vcardPhone}</label>
                  <input
                    id="qr-vcard-phone"
                    type="tel"
                    name="vcardPhone"
                    className="styled-input"
                    value={formData.vcardPhone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-vcard-email">{f.vcardEmail}</label>
                  <input
                    id="qr-vcard-email"
                    type="email"
                    name="vcardEmail"
                    className="styled-input"
                    value={formData.vcardEmail}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-vcard-company">{f.vcardCompany}</label>
                <input
                  id="qr-vcard-company"
                  type="text"
                  name="vcardCompany"
                  className="styled-input"
                  value={formData.vcardCompany}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {type === 'whatsapp' && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-wa-phone">{f.waPhone}</label>
                <input
                  id="qr-wa-phone"
                  type="tel"
                  name="waPhone"
                  className="styled-input"
                  value={formData.waPhone}
                  onChange={handleChange}
                  placeholder="5511999999999"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-wa-text">{f.waText}</label>
                <textarea
                  id="qr-wa-text"
                  name="waText"
                  className="styled-input"
                  rows="2"
                  value={formData.waText}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {type === 'location' && (
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="qr-loc-lat">{f.locLat}</label>
                <input
                  id="qr-loc-lat"
                  type="text"
                  name="locLat"
                  className="styled-input"
                  value={formData.locLat}
                  onChange={handleChange}
                  placeholder="-23.550520"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-loc-lng">{f.locLng}</label>
                <input
                  id="qr-loc-lng"
                  type="text"
                  name="locLng"
                  className="styled-input"
                  value={formData.locLng}
                  onChange={handleChange}
                  placeholder="-46.633308"
                />
              </div>
            </div>
          )}

          {type === 'pix' && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-pix-key">{f.pixKey}</label>
                <input
                  id="qr-pix-key"
                  type="text"
                  name="pixKey"
                  className="styled-input"
                  value={formData.pixKey}
                  onChange={handleChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-pix-name">{f.pixName}</label>
                  <input
                    id="qr-pix-name"
                    type="text"
                    name="pixName"
                    className="styled-input"
                    value={formData.pixName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-pix-city">{f.pixCity}</label>
                  <input
                    id="qr-pix-city"
                    type="text"
                    name="pixCity"
                    className="styled-input"
                    value={formData.pixCity}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-pix-amount">{f.pixAmount}</label>
                <input
                  id="qr-pix-amount"
                  type="number"
                  step="0.01"
                  name="pixAmount"
                  className="styled-input"
                  value={formData.pixAmount}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </div>
            </>
          )}

          {type === 'event' && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-event-title">{f.eventTitle}</label>
                <input
                  id="qr-event-title"
                  type="text"
                  name="eventTitle"
                  className="styled-input"
                  value={formData.eventTitle}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-event-loc">{f.eventLoc}</label>
                <input
                  id="qr-event-loc"
                  type="text"
                  name="eventLoc"
                  className="styled-input"
                  value={formData.eventLoc}
                  onChange={handleChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-event-start">{f.eventStart}</label>
                  <input
                    id="qr-event-start"
                    type="datetime-local"
                    name="eventStart"
                    className="styled-input"
                    value={formData.eventStart}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-event-end">{f.eventEnd}</label>
                  <input
                    id="qr-event-end"
                    type="datetime-local"
                    name="eventEnd"
                    className="styled-input"
                    value={formData.eventEnd}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </>
          )}

          {type === 'appstore' && (
            <div className="form-group">
              <label className="form-label" htmlFor="qr-app-url">{f.appUrl}</label>
              <input
                id="qr-app-url"
                type="url"
                name="appUrl"
                className="styled-input"
                value={formData.appUrl}
                onChange={handleChange}
                placeholder="https://play.google.com/..."
              />
            </div>
          )}

          {type === 'wifi' && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="qr-wifi-ssid">{f.wifiSsid}</label>
                <input
                  id="qr-wifi-ssid"
                  type="text"
                  name="wifiSsid"
                  className="styled-input"
                  value={formData.wifiSsid}
                  onChange={handleChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-wifi-pass">{f.wifiPass}</label>
                  <input
                    id="qr-wifi-pass"
                    type="password"
                    name="wifiPass"
                    className="styled-input"
                    value={formData.wifiPass}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qr-wifi-type">{f.wifiType}</label>
                  <select
                    id="qr-wifi-type"
                    name="wifiType"
                    className="styled-input"
                    value={formData.wifiType}
                    onChange={handleChange}
                  >
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">{f.wifiNone}</option>
                  </select>
                </div>
              </div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  name="wifiHidden"
                  checked={formData.wifiHidden}
                  onChange={handleChange}
                />
                <span>{f.wifiHidden}</span>
              </label>
            </>
          )}
        </div>

        <div className="logo-section">
          <span className="form-label--mono">{t.upload}</span>
          <div className="logo-controls">
            <div className="file-input-wrapper">
              <button type="button" className="btn btn--outline btn--sm">
                <Upload size={15} />
                <span>{t.btnUpload}</span>
              </button>
              <input type="file" accept="image/*" onChange={handleImageUpload} aria-label={t.btnUpload} />
            </div>

            {logoUrl && (
              <div className="logo-chip">
                <img src={logoUrl} alt="" className="logo-chip__thumb" />
                <span>{t.logoActive}</span>
                <button
                  type="button"
                  className="btn-text-danger"
                  onClick={() => setLogoUrl('')}
                  aria-label={t.btnRemove}
                >
                  <X size={14} />
                  <span>{t.btnRemove}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Preview Panel */}
      <aside className="panel panel--accent panel--sticky">
        <div className="panel__accent-bar" aria-hidden="true" />
        <div className="panel__header">
          <span className="panel__label">{t.previewLabel}</span>
          <span className="panel__meta">ECC H · {activeFormat.label}</span>
        </div>

        <div className="qr-stage">
          <span className="qr-stage__corner qr-stage__corner--tl" aria-hidden="true">+</span>
          <span className="qr-stage__corner qr-stage__corner--tr" aria-hidden="true">+</span>
          <span className="qr-stage__corner qr-stage__corner--bl" aria-hidden="true">+</span>
          <span className="qr-stage__corner qr-stage__corner--br" aria-hidden="true">+</span>

          <div className="qr-canvas-frame">
            <QRCodeCanvas
              id="qr-code-canvas"
              value={finalContent || ' '}
              size={exportSize}
              style={{ width: '240px', height: '240px' }}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin={true}
              imageSettings={
                logoUrl
                  ? {
                      src: logoUrl,
                      x: undefined,
                      y: undefined,
                      height: Math.round(exportSize * 0.2),
                      width: Math.round(exportSize * 0.2),
                      excavate: true,
                    }
                  : undefined
              }
            />
            {isVector && (
              <div style={{ display: 'none' }} aria-hidden="true">
                <QRCodeSVG
                  id="qr-code-svg"
                  value={finalContent || ' '}
                  size={512}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  level="H"
                  includeMargin={true}
                  imageSettings={
                    logoUrl
                      ? {
                          src: logoUrl,
                          x: undefined,
                          y: undefined,
                          height: 102,
                          width: 102,
                          excavate: true,
                        }
                      : undefined
                  }
                />
              </div>
            )}
          </div>
        </div>

        <div className="qr-preview-caption">
          <span>{isVector ? 'VECTOR · SVG' : `${exportSize}×${exportSize} PX`}</span>
          <span>{`${type.toUpperCase()}-QR-CUSTOM.${activeFormat.ext.toUpperCase()}`}</span>
        </div>

        <div className="export-options">
          <div className="export-group">
            <span className="form-label--mono">{t.formatLabel}</span>
            <div className="export-pills" role="radiogroup" aria-label={t.formatLabel}>
              {FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  role="radio"
                  aria-checked={imageFormat === fmt.id}
                  className={`export-pill ${imageFormat === fmt.id ? 'export-pill--active' : ''}`}
                  onClick={() => setImageFormat(fmt.id)}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {!isVector ? (
            <div className="export-group">
              <span className="form-label--mono">{t.resolutionLabel}</span>
              <div className="export-pills" role="radiogroup" aria-label={t.resolutionLabel}>
                {RESOLUTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={exportSize === size}
                    className={`export-pill ${exportSize === size ? 'export-pill--active' : ''}`}
                    onClick={() => setExportSize(size)}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="export-note">{t.vectorNote}</p>
          )}

          {isLossy && (
            <div className="export-group">
              <div className="export-slider-head">
                <label className="form-label--mono" htmlFor="qr-quality-range">
                  {t.qualityLabel}
                </label>
                <span className="export-slider-value">{imageQuality}%</span>
              </div>
              <input
                id="qr-quality-range"
                type="range"
                min="50"
                max="100"
                step="5"
                value={imageQuality}
                onChange={(e) => setImageQuality(Number(e.target.value))}
                className="export-slider"
              />
            </div>
          )}
        </div>

        <div className="qr-preview-actions">
          <button
            type="button"
            className="btn btn--primary btn--full"
            onClick={handleDownload}
          >
            <Download size={16} />
            <span>{`${t.btnDownload} ${activeFormat.label}`}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
