const express = require('express');
const axios = require('axios');
const cors = require('cors'); // ⬅️ Add CORS
require('dotenv').config();
const xml2js = require('xml2js');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Enable CORS
app.use(cors({
  origin: 'http://localhost:4200', // Frontend origin -only this port can access our backend
  credentials: true
}));

app.use(express.json());

// ✅ Environment Variables
const {
  SAP_USERNAME,
  SAP_PASSWORD,
  SAP_LOGIN_URL,
  SAP_PROFILE_URL,
  SAP_DELIVERIES_URL,
  SAP_AGING_URL,
  SAP_INQUIRY_URL,
  SAP_INVOICES_URL,
  SAP_MEMOS_URL,
  SAP_SALES_URL,
  SAP_OVERALL_URL
} = process.env;

//🟢 -----------------------------------------------------LOGIN ROUTE---------------------------------------------------------------
app.post('/login', async (req, res) => {
  const { CUSTOMER_ID, PASSWORD } = req.body;

  if (!CUSTOMER_ID || !PASSWORD) {
    return res.status(400).json({ message: 'CUSTOMER_ID and PASSWORD are required' });
  }

  // ✅ Match Postman SOAP 1.2 request exactly
  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmLogin xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <ICustomerId>${CUSTOMER_ID}</ICustomerId>
          <IPassword>${PASSWORD}</IPassword>
        </n0:ZthiCustFmLogin>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_LOGIN_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml; charset=utf-8' }, // ✅ SOAP 1.2 Content-Type
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    res.status(200).json({
      message: 'Login successful',
      raw: response.data
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Login failed',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});


// 🟢--------------------------------------------------------- PROFILE ROUTE---------------------------------------------------------
app.post('/profile', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) {
    return res.status(400).json({ message: 'CUSTOMER_ID is required' });
  }

  // ✅ Match Postman SOAP 1.2 request exactly
  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmProfilee xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <CustomerId>${CUSTOMER_ID}</CustomerId>
        </n0:ZthiCustFmProfilee>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_PROFILE_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml; charset=utf-8' }, // ✅ SOAP 1.2 Content-Type
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    res.status(200).json({
      message: 'Profile fetched successfully',
      raw: response.data
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Profile fetch failed',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});


// 🟢-------------------------------------------------------- DELIVERIES ROUTE-------------------------------------------------------------
app.post('/deliveries', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) return res.status(400).json({ message: 'CUSTOMER_ID is required' });

  const soapRequest = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soapenv:Header/>
      <soapenv:Body>
        <urn:ZthiCustFmDeliveries>
          <CustomerId>${CUSTOMER_ID}</CustomerId>
        </urn:ZthiCustFmDeliveries>
      </soapenv:Body>
    </soapenv:Envelope>
  `;

  try {
    const response = await axios.post(SAP_DELIVERIES_URL, soapRequest, {
      headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': ''
      },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    res.status(200).json({ message: 'Deliveries fetched successfully', raw: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch deliveries',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});

// 🟢 ------------------------------------------------------AGING ROUTE---------------------------------------------------------------
app.post('/aging', async (req, res) => {
  const { customerId } = req.body;
  if (!customerId) return res.status(400).json({ message: 'customerId is required' });

  const paddedCustomerId = customerId.padStart(10, '0');
  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmAging xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <CustomerId>${paddedCustomerId}</CustomerId>
        </n0:ZthiCustFmAging>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_AGING_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml;charset=UTF-8' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    res.status(200).send(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch aging data',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});

// 🟢 ------------------------------------------------------INQUIRY ROUTE-------------------------------------------------------------
app.post('/inquiry', async (req, res) => {
  const { customerId } = req.body;
  if (!customerId) return res.status(400).json({ message: 'customerId is required' });

  const soapRequest = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soapenv:Header/>
      <soapenv:Body>
        <urn:ZthiCustFmInquiry>
          <CustomerId>${customerId}</CustomerId>
        </urn:ZthiCustFmInquiry>
      </soapenv:Body>
    </soapenv:Envelope>
  `;

  try {
    const response = await axios.post(SAP_INQUIRY_URL, soapRequest, {
      headers: { 'Content-Type': 'text/xml' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    res.status(200).json({ message: 'Inquiry data fetched successfully', raw: response.data });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Inquiry fetch failed',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});

// 🟢--------------------------------------------------------- INVOICES ROUTE--------------------------------------------------------
app.post('/invoices', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) return res.status(400).json({ message: 'CUSTOMER_ID is required' });

  const soapRequest = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soapenv:Header/>
      <soapenv:Body>
        <urn:ZthiCustFmInvoices>
          <CustomerId>${CUSTOMER_ID}</CustomerId>
        </urn:ZthiCustFmInvoices>
      </soapenv:Body>
    </soapenv:Envelope>
  `;

  try {
    const response = await axios.post(SAP_INVOICES_URL, soapRequest, {
      headers: { 'Content-Type': 'text/xml' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    parser.parseString(response.data, (err, result) => {
      if (err) return res.status(500).json({ message: 'XML parsing error', error: err.message });

      try {
        const invoices = result['soapenv:Envelope']['soapenv:Body']['n0:ZthiCustFmInvoicesResponse']['EtInvoices']['item'];
        res.status(200).json({ message: 'Invoices fetched successfully', data: invoices });
      } catch (parseError) {
        res.status(200).json({ message: 'Invoices fetched, but parsing failed or data was empty', raw: result });
      }
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch invoices',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});


// 🟢----------------------------------------------------------- SALES ROUTE--------------------------------------------------------
app.post('/sales', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) return res.status(400).json({ message: 'CUSTOMER_ID is required' });

  const paddedCustomerId = CUSTOMER_ID.padStart(10, '0');
  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <urn:ZthiCustFmSales>
          <CustomerId>${paddedCustomerId}</CustomerId>
        </urn:ZthiCustFmSales>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_SALES_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml;charset=UTF-8' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    parser.parseString(response.data, (err, result) => {
      if (err) return res.status(500).json({ message: 'XML parsing error', error: err.message });

      try {
        const salesData = result['env:Envelope']['env:Body']['n0:ZthiCustFmSalesResponse']['ESales']['item'];
        res.status(200).json({ message: 'Sales data fetched successfully', data: Array.isArray(salesData) ? salesData : [salesData] });
      } catch (parseError) {
        res.status(200).json({ message: 'Sales fetched, but parsing failed', raw: result });
      }
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch sales data',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});


// 🟢-------------------------------------------------------------- MEMOS ROUTE---------------------------------------------------------
app.post('/memos', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) return res.status(400).json({ message: 'CUSTOMER_ID is required' });

  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmMemos xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <CustomerId>${CUSTOMER_ID}</CustomerId>
        </n0:ZthiCustFmMemos>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_MEMOS_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml;charset=UTF-8' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    parser.parseString(response.data, (err, result) => {
      if (err) return res.status(500).json({ message: 'XML parsing error', error: err.message });

      try {
        const items = result['env:Envelope']['env:Body']['n0:ZthiCustFmMemosResponse']['EMemo']['item'];
        res.status(200).json({ message: 'Memos fetched successfully', data: Array.isArray(items) ? items : [items] });
      } catch (parseError) {
        res.status(200).json({ message: 'Memos fetched, but parsing failed', raw: result });
      }
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch memos',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});

// 🟢 ----------------------------------------------------OVERALL ROUTE--------------------------------------------------------
app.post('/overall', async (req, res) => {
  const { CUSTOMER_ID } = req.body;
  if (!CUSTOMER_ID) return res.status(400).json({ message: 'CUSTOMER_ID is required' });

  const paddedCustomerId = CUSTOMER_ID.padStart(10, '0');
  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmOverall xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <CustomerId>${paddedCustomerId}</CustomerId>
        </n0:ZthiCustFmOverall>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(SAP_OVERALL_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml;charset=UTF-8' },
      auth: { username: SAP_USERNAME, password: SAP_PASSWORD }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    parser.parseString(response.data, (err, result) => {
      if (err) return res.status(500).json({ message: 'XML parsing error', error: err.message });

      try {
        const overallData = result['env:Envelope']['env:Body']['n0:ZthiCustFmOverallResponse']['EOverall'];
        res.status(200).json({ message: 'Overall data fetched successfully', data: overallData });
      } catch (parseErr) {
        res.status(200).json({ message: 'Overall fetched but parsing failed', raw: result });
      }
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch overall data',
      error: error.message,
      response: error.response?.data || 'No response body'
    });
  }
});

const fs = require('fs'); // Already imported if using file system

//----------------------------------------pdf download-----------------------------------------------


require('dotenv').config();


app.use(express.json());

app.post('/pdf', async (req, res) => {
  const { InvoiceNo } = req.body;
  if (!InvoiceNo) return res.status(400).json({ message: 'InvoiceNo is required' });

  const soapRequest = `
    <soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
                   xmlns:urn="urn:sap-com:document:sap:soap:functions:mc-style">
      <soap:Header/>
      <soap:Body>
        <n0:ZthiCustFmPdf xmlns:n0="urn:sap-com:document:sap:soap:functions:mc-style">
          <InvoiceNo>${InvoiceNo}</InvoiceNo>
        </n0:ZthiCustFmPdf>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(process.env.SAP_PDF_URL, soapRequest, {
      headers: { 'Content-Type': 'application/soap+xml' },
      auth: { username: process.env.SAP_USERNAME, password: process.env.SAP_PASSWORD }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    parser.parseString(response.data, (err, result) => {
      if (err) return res.status(500).json({ message: 'XML parsing error', error: err.message });

      // Extract Base64 PDF
      const pdfBase64 =
        result?.['soap:Envelope']?.['soap:Body']?.['n0:ZthiCustFmPdfResponse']?.EPdfBase64;

      if (!pdfBase64) {
        return res.status(404).json({ message: 'No PDF found in SAP response', raw: result });
      }

      const buffer = Buffer.from(pdfBase64, 'base64');
      res.setHeader('Content-Disposition', `attachment; filename="invoice_${InvoiceNo}.pdf"`);
      res.setHeader('Content-Type', 'application/pdf');
      res.send(buffer);
    });
  } catch (error) {
    res.status(500).json({ message: 'SAP request failed', error: error.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));

// 🟢 HEALTH CHECK
app.get('/', (req, res) => {
  res.send('✅ Customer Portal Backend is running');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
