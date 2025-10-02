// helpers/morosidadHelper.js
const MorosidadModel = require('../models/Morosidad');
// const nodemailer = require('nodemailer'); // npm install nodemailer (si se usa email)
// const twilio = require('twilio'); // npm install twilio (si se usa SMS)

const morosidadHelper = {};

// Verifica pagos morosos y envía notificaciones si es necesario
morosidadHelper.verificarYMandarNotificaciones = async () => {
  console.log("Iniciando verificación de morosidad...");
  try {
    // Obtener pagos pendientes con más de 90 días de retraso
    const pagosMorosos = await MorosidadModel.getPagosMorosos(90);

    for (const pago of pagosMorosos) {
      // Verificar si ya pasaron 15, 30, 45, ... días desde que se volvió moroso (90 días)
      const diasDesdeMorosidad = pago.dias_retraso - 90;
      const intervaloNotificacion = 15; // Días

      // Calcular si es momento de enviar una notificación
      // (diasDesdeMorosidad / intervalo) debe ser un número entero
      if (diasDesdeMorosidad > 0 && diasDesdeMorosidad % intervaloNotificacion === 0) {
        console.log(`Enviando notificación para pago ID ${pago.id_pago}, Residente ${pago.CI_residente}, correo ${pago.correo}, días de retraso: ${pago.dias_retraso}`);
        // Llamar a la función de envío real aquí (email, SMS, etc.)
        await morosidadHelper.enviarNotificacion(pago);
        // Opcional: Registrar la notificación en la DB
        // await MorosidadModel.registrarNotificacion(pago.id_pago, 'email', `Recordatorio de pago pendiente. Días de retraso: ${pago.dias_retraso}.`);
      }
    }
    console.log("Verificación de morosidad finalizada.");
  } catch (error) {
    console.error('Error en verificarYMandarNotificaciones:', error);
    // Manejar el error, posiblemente reintentar o registrar en log
  }
};

// Función para enviar la notificación (simulada o real)
morosidadHelper.enviarNotificacion = async (pago) => {
  // Simular envío de notificación por correo
  // En una implementación real, usarías nodemailer, twilio, etc.
  const mensaje = `Estimado/a residente del departamento ${pago.id_departamento},\n\n`
               + `Le recordamos que tiene un pago pendiente por concepto de "${pago.tipo}" con un monto de ${pago.monto}.\n`
               + `La fecha de vencimiento original era ${pago.fecha_vencimiento} y actualmente presenta ${pago.dias_retraso} días de retraso.\n\n`
               + `Por favor, realice el pago a la brevedad para evitar recargos o acciones posteriores.\n\n`
               + `Saludos cordiales,\nAdministración del Condominio.`;

  console.log(`--- Simulando envío de notificación ---`);
  console.log(`Destinatario: ${pago.correo}`);
  console.log(`Asunto: Recordatorio de Pago Pendiente`);
  console.log(`Mensaje:\n${mensaje}`);
  console.log(`--- Fin simulación ---`);

  // Ejemplo con nodemailer (descomentar y configurar para uso real):
  /*
  const transporter = nodemailer.createTransporter({
    // Configuración del servicio de correo (Gmail, Outlook, etc.)
    service: 'gmail',
    auth: {
      user: 'tu_correo@gmail.com',
      pass: 'tu_contraseña_app'
    }
  });

  const mailOptions = {
    from: 'tu_correo@gmail.com',
    to: pago.correo,
    subject: 'Recordatorio de Pago Pendiente',
    text: mensaje
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Notificación enviada por correo a ${pago.correo} para el pago ${pago.id_pago}`);
  } catch (error) {
    console.error(`Error al enviar correo a ${pago.correo} para el pago ${pago.id_pago}:`, error);
    // Manejar error de envío
  }
  */
};

module.exports = morosidadHelper;