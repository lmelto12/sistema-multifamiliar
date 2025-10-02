// helpers/facturacionHelper.js
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode'); // npm install qrcode
const puppeteer = require('puppeteer'); // npm install puppeteer

const generarQR = async (contenido) => {
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(contenido);
    return qrCodeDataUrl;
  } catch (err) {
    console.error('Error al generar QR:', err);
    throw new Error('No se pudo generar el código QR');
  }
};

const generarPDF = async (reciboData, nombreArchivo) => {
  const browser = await puppeteer.launch({ headless: true }); // Puede ser headless o no
  const page = await browser.newPage();

  // HTML simple para el recibo
  const htmlContent = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          .header { text-align: center; }
          .content { margin: 20px 0; }
          .footer { text-align: center; font-size: 0.8em; color: gray; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Recibo de Pago</h1>
        </div>
        <div class="content">
          <p><strong>ID Recibo:</strong> ${reciboData.id_recibo}</p>
          <p><strong>ID Pago:</strong> ${reciboData.id_pago}</p>
          <p><strong>Razón Social:</strong> ${reciboData.razonsocial}</p>
          <p><strong>Monto:</strong> ${reciboData.monto}</p>
          <p><strong>Fecha:</strong> ${reciboData.fecha}</p>
          <p><strong>Estado:</strong> ${reciboData.estado}</p>
          <p><strong>Detalle:</strong> ${reciboData.detalle}</p>
        </div>
        <div class="footer">
          <!-- Aquí puedes insertar la imagen del QR generado previamente -->
          <img src="${reciboData.qrCodeDataUrl}" alt="Código QR" style="width: 100px; height: 100px;"/>
        </div>
      </body>
    </html>
  `;

  await page.setContent(htmlContent);
  const pdfBuffer = await page.pdf({ format: 'A4' });

  const filePath = path.join(__dirname, '../public/pdfs', nombreArchivo);
  fs.writeFileSync(filePath, pdfBuffer);

  await browser.close();

  return filePath; // Retorna la ruta del archivo generado
};

const crearReciboYPDF = async (pago) => {
  // 1. Obtener información del departamento y residente para la razón social
  // (Esto normalmente lo haría el modelo Pago, pero aquí lo asumimos ya disponible o lo obtenemos por separado)
  // Por simplicidad, asumimos una razón social fija o la obtenemos de otra manera
  const razonsocial = "Condominio SA"; // O se obtiene del modelo Departamento/Contrato/Residente
  const monto = pago.monto;
  const fecha = pago.fecha_pago;
  const estado = pago.estado;
  const detalle = pago.descripcion_mantenimiento || `Pago de ${pago.tipo}`; // Detalle del recibo

  // 2. Generar contenido del QR (puede ser la URL del recibo, ID de pago, etc.)
  const qrContent = `ID_PAGO:${pago.id_pago}|MONTO:${pago.monto}|FECHA:${pago.fecha_pago}`;
  const qrCodeDataUrl = await generarQR(qrContent);

  // 3. Crear el objeto de recibo
  const reciboData = {
    id_pago: pago.id_pago,
    id_dispositivo: null, // O el ID del dispositivo que generó el pago/recibo
    razonsocial,
    monto,
    fecha,
    estado,
    detalle
  };

  // 4. Guardar el recibo en la base de datos
  const ReciboModel = require('../models/Recibo'); // Importar modelo
  const reciboCreado = await ReciboModel.create(reciboData);

  // 5. Añadir el QR al objeto recién creado para el PDF
  reciboCreado.qrCodeDataUrl = qrCodeDataUrl;

  // 6. Generar el PDF
  const nombreArchivo = `recibo_${pago.id_pago}.pdf`;
  const rutaPDF = await generarPDF(reciboCreado, nombreArchivo);

  return { recibo: reciboCreado, rutaPDF };
};

module.exports = { crearReciboYPDF };