const forge = require('node-forge');
const fs = require('fs');
const path = require('path');

function generateSelfSignedCert() {
    const keys = forge.pki.rsa.generateKeyPair(2048);
    const cert = forge.pki.createCertificate();
    
    cert.publicKey = keys.publicKey;
    cert.serialNumber = '01';
    cert.validity.notBefore = new Date();
    cert.validity.notAfter = new Date();
    cert.validity.notAfter.setFullYear(cert.validity.notBefore.getFullYear() + 1);

    const attrs = [
        { name: 'commonName', value: 'Permissa Pentester Internal' },
        { name: 'countryName', value: 'BR' },
        { shortName: 'ST', value: 'São Paulo' },
        { name: 'localityName', value: 'São Paulo' },
        { name: 'organizationName', value: 'Permissa Pentester' },
        { shortName: 'OU', value: 'TI' }
    ];
    
    cert.setSubject(attrs);
    cert.setIssuer(attrs);
    cert.sign(keys.privateKey);

    const p12Asn1 = forge.pkcs12.toPkcs12Asn1(keys.privateKey, [cert], 'password');
    const p12Der = forge.asn1.toDer(p12Asn1).getBytes();
    
    const certPath = path.join(__dirname, '..', 'certs', 'certificate.p12');
    fs.writeFileSync(certPath, p12Der, { encoding: 'binary' });
    console.log(`Certificado gerado em: ${certPath}`);
}

generateSelfSignedCert();
