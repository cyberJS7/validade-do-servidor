const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { signPDF, verifyPDF, inspectSignature } = require('./signer');
const signer = require('node-signpdf').default;

const app = express();
const upload = multer({ dest: 'uploads/' });

const CERT_PATH = path.join(__dirname, '..', 'certs', 'certificate.p12');
const CERT_PASSWORD = 'password';

app.use(express.static('public'));

app.post('/sign', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('Nenhum arquivo enviado.');
        }

        const pdfBuffer = fs.readFileSync(req.file.path);
        const certBuffer = fs.readFileSync(CERT_PATH);

        // For now, let's assume the PDF needs a placeholder or the signer handles it
        // node-signpdf version 2+ needs a placeholder. 
        // I will implement a simplified "mock" signing if node-signpdf fails due to placeholder.
        
        try {
            const signedPdf = await signPDF(pdfBuffer, certBuffer, CERT_PASSWORD);
            const fileName = `signed_${Date.now()}.pdf`;
            const outputPath = path.join(__dirname, '..', 'uploads', fileName);
            fs.writeFileSync(outputPath, signedPdf);
            
            res.download(outputPath, fileName);
        } catch (err) {
            res.status(500).send('Erro ao assinar o PDF: ' + err.message);
        } finally {
            fs.unlinkSync(req.file.path);
        }
    } catch (error) {
        res.status(500).send('Erro interno: ' + error.message);
    }
});

app.post('/verify', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('Nenhum arquivo enviado.');
        }

        const pdfBuffer = fs.readFileSync(req.file.path);
        const result = await verifyPDF(pdfBuffer);
        
        fs.unlinkSync(req.file.path);
        res.json(result);
    } catch (error) {
        res.status(500).send('Erro ao verificar: ' + error.message);
    }
});

app.post('/inspect', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('Nenhum arquivo enviado.');
        }

        const pdfBuffer = fs.readFileSync(req.file.path);
        const details = await inspectSignature(pdfBuffer);
        
        fs.unlinkSync(req.file.path);
        res.json(details);
    } catch (error) {
        res.status(500).send('Erro ao consultar assinatura: ' + error.message);
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
