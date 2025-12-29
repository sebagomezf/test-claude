# Configuración del Formulario de Contacto

El formulario de contacto está completamente funcional con validaciones en el frontend. Para que pueda enviar correos electrónicos a tu dirección, necesitas configurar un servicio de backend. Aquí tienes tres opciones:

## Opción 1: Formspree (Recomendado - Más Fácil)

Formspree es un servicio gratuito que permite recibir emails de formularios sin necesidad de backend.

### Pasos:

1. Ve a [https://formspree.io](https://formspree.io)
2. Crea una cuenta gratuita
3. Crea un nuevo formulario y obtén tu endpoint único
4. En el archivo `script.js`, busca la línea 292 y descomenta el código de Formspree:

```javascript
// Reemplaza esta línea (línea 305-311):
const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});

// Por esta (descomenta las líneas 292-298 y reemplaza YOUR_FORMSPREE_ID):
const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});
```

5. Reemplaza `YOUR_FORMSPREE_ID` con el ID que obtuviste de Formspree
6. Guarda los cambios

**Plan Gratuito:** 50 envíos por mes
**Plan de Pago:** Desde $10/mes para más envíos

---

## Opción 2: EmailJS

EmailJS permite enviar emails directamente desde JavaScript sin backend.

### Pasos:

1. Ve a [https://www.emailjs.com](https://www.emailjs.com)
2. Crea una cuenta gratuita
3. Configura un servicio de email (Gmail, Outlook, etc.)
4. Crea una plantilla de email
5. Obtén tu Service ID, Template ID y Public Key
6. Agrega el SDK de EmailJS en tu `index.html` antes de cerrar el `</body>`:

```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script type="text/javascript">
   (function(){
      emailjs.init("YOUR_PUBLIC_KEY");
   })();
</script>
```

7. En el archivo `script.js`, busca la línea 301 y descomenta:

```javascript
// Reemplaza el código de la opción 3 por:
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
    .then(function(response) {
        // Success
        formMessage.className = 'form-message success';
        formMessage.textContent = '¡Mensaje enviado exitosamente! Te contactaré pronto.';
        contactForm.reset();
        clearAllErrors();
    }, function(error) {
        throw new Error('Error al enviar el mensaje');
    });
```

8. Reemplaza `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID` y `YOUR_TEMPLATE_ID` con tus credenciales

**Plan Gratuito:** 200 emails por mes

---

## Opción 3: Backend Propio (Node.js + Nodemailer)

Si prefieres tener control total, puedes crear tu propio backend.

### Pasos:

1. Crea una carpeta `backend` en tu proyecto
2. Instala las dependencias:

```bash
cd backend
npm init -y
npm install express nodemailer cors dotenv
```

3. Crea un archivo `server.js`:

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: 'gmail', // o tu servicio de email
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/api/contact', async (req, res) => {
    const { nombre, email, empresa, mensaje } = req.body;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO, // tu email donde recibirás los mensajes
        subject: `Nuevo mensaje de contacto - ${nombre}`,
        html: `
            <h2>Nuevo mensaje de contacto</h2>
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Empresa:</strong> ${empresa}</p>
            <p><strong>Mensaje:</strong></p>
            <p>${mensaje}</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: 'Email enviado exitosamente' });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error al enviar el email' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
```

4. Crea un archivo `.env`:

```
EMAIL_USER=tu-email@gmail.com
EMAIL_PASS=tu-contraseña-de-aplicación
EMAIL_TO=donde-recibir@gmail.com
PORT=3000
```

5. Inicia el servidor:

```bash
node server.js
```

6. El código en `script.js` ya está configurado para usar `/api/contact`

---

## Configuración para Gmail (Para opciones 2 y 3)

Si usas Gmail, necesitas generar una "Contraseña de aplicación":

1. Ve a tu cuenta de Google
2. Seguridad → Verificación en dos pasos (debe estar activada)
3. Contraseñas de aplicaciones
4. Genera una nueva contraseña
5. Usa esa contraseña en lugar de tu contraseña normal

---

## Recomendación

Para sitios estáticos simples, **Formspree** es la opción más rápida y fácil. Solo toma 5 minutos configurarlo y no requiere backend ni servidor.

Para mayor control y personalización, usa un **backend propio** con Node.js.

---

## Contacto de Respaldo

Mientras configuras el servicio de email, puedes agregar tu email directamente en el sitio para que los usuarios puedan contactarte. Por ejemplo, en la sección de contacto:

```html
<p>O escríbeme directamente a: <a href="mailto:tu-email@ejemplo.com">tu-email@ejemplo.com</a></p>
```
