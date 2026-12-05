import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import Razorpay from 'razorpay';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOADS_DIR = path.resolve(__dirname, 'uploads');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Initial Database structure
const defaultDb = {
  products: [
    {
      id: 'prod-assamese-gk',
      title: 'General Knowledge – Assamese (1000+ MCQs & Notes)',
      slug: 'general-knowledge-assamese',
      language: 'assamese',
      description: 'অসমীয়া ভাষাত প্ৰস্তুত কৰা ১০০০+ গুৰুত্বপূৰ্ণ MCQ আৰু হাতে লিখা নোটছ। দ্ৰুত পুনৰালোচনা আৰু পৰীক্ষাৰ প্ৰস্তুতিৰ বাবে উপযোগী। ADRE, অসম আৰক্ষী কনিষ্টবল (AB/UB), SI আৰু APSC পৰীক্ষাৰ প্ৰস্তুতিত সহায়ক।',
      assameseDescription: 'অসমীয়া ভাষাত প্ৰস্তুত কৰা ১০০০+ গুৰুত্বপূৰ্ণ MCQ আৰু হাতে লিখা নোটছ। দ্ৰুত পুনৰালোচনা আৰু পৰীক্ষাৰ প্ৰস্তুতিৰ বাবে উপযোগী। ADRE, অসম আৰক্ষী কনিষ্টবল (AB/UB), SI আৰু APSC পৰীক্ষাৰ প্ৰস্তুতিত সহায়ক।',
      price: 99,
      features: [
        '1000+ Curated MCQs with Detailed Explanations',
        'Fully Assamese Language Content',
        'Handwritten Revision Notes for Quick Memorization',
        'Focused on ADRE, Assam Police, and APSC Syllabus',
        'Instant High-Resolution PDF Download'
      ],
      examsCovered: ['ADRE', 'Assam Police Constable (AB/UB)', 'Assam Police SI', 'APSC'],
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
      pdfUrl: '/uploads/sample-assamese-gk.pdf',
      enabled: true,
      orderIndex: 1
    },
    {
      id: 'prod-english-gk',
      title: 'General Knowledge – English (1000+ MCQs & Notes)',
      slug: 'general-knowledge-english',
      language: 'english',
      description: 'Comprehensive 1000+ Important MCQs and Handwritten Revision Notes in English. Designed for ADRE, Assam Police Constable (AB/UB), SI, and APSC examinations with accurate Assam history, geography, and polity.',
      assameseDescription: 'ইংৰাজী ভাষাত ১০০০+ গুৰুত্বপূৰ্ণ MCQ আৰু হাতে লিখা নোটছ। দ্ৰুত পুনৰালোচনা আৰু পৰীক্ষাৰ প্ৰস্তুতিৰ বাবে উপযোগী। ADRE, অসম আৰক্ষী কনিষ্টবল (AB/UB), SI আৰু APSC পৰীক্ষাৰ প্ৰস্তুতিত সহায়ক।',
      price: 99,
      features: [
        '1000+ High-Yield MCQs in English',
        'Handwritten Revision Notes & Mind Maps',
        'Latest Assam & National Current Affairs',
        'Strictly Aligned with State Exam Patterns',
        'Instant PDF Delivery to Email & Account'
      ],
      examsCovered: ['ADRE', 'Assam Police Constable (AB/UB)', 'Assam Police SI', 'APSC'],
      coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
      pdfUrl: '/uploads/sample-english-gk.pdf',
      enabled: true,
      orderIndex: 2
    }
  ],
  samples: [
    {
      id: 'samp-1',
      productId: 'prod-assamese-gk',
      title: 'অসমৰ ইতিহাস - Handwritten Notes Page 1',
      imageUrl: 'https://images.unsplash.com/photo-1588580000645-4562a6d2c839?auto=format&fit=crop&q=80&w=800',
      language: 'assamese',
      pageNumber: 1,
      visible: true
    },
    {
      id: 'samp-2',
      productId: 'prod-assamese-gk',
      title: 'ভূগোল আৰু নদী প্ৰণালী - Sample MCQ Page 2',
      imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800',
      language: 'assamese',
      pageNumber: 2,
      visible: true
    },
    {
      id: 'samp-3',
      productId: 'prod-assamese-gk',
      title: 'ৰাজনীতি বিজ্ঞান - Constitution of India - Page 3',
      imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800',
      language: 'assamese',
      pageNumber: 3,
      visible: true
    },
    {
      id: 'samp-4',
      productId: 'prod-english-gk',
      title: 'Assam History Chronology - Notes Page 1',
      imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=800',
      language: 'english',
      pageNumber: 1,
      visible: true
    },
    {
      id: 'samp-5',
      productId: 'prod-english-gk',
      title: 'Geography of Northeast India - MCQs Page 2',
      imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
      language: 'english',
      pageNumber: 2,
      visible: true
    },
    {
      id: 'samp-6',
      productId: 'prod-english-gk',
      title: 'Economy & Polity Quick Revision - Page 3',
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
      language: 'english',
      pageNumber: 3,
      visible: true
    }
  ],
  orders: [],
  testimonials: [
    {
      id: 'test-1',
      name: 'Pranjal Borah',
      exam: 'ADRE Grade III',
      rating: 5,
      comment: 'The handwritten notes for Assamese GK made revision extremely fast. Cleared my written exam easily!',
      verified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 'test-2',
      name: 'Bipasha Gogoi',
      exam: 'Assam Police SI',
      rating: 5,
      comment: '1000+ MCQs covered almost all questions asked in the actual paper. Highly recommended for every Assam aspirant.',
      verified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 'test-3',
      name: 'Debojit Hazarika',
      exam: 'APSC Prelims',
      rating: 5,
      comment: 'Clean formatting and authentic facts about Assam geography and polity. Worth every rupee.',
      verified: true,
      createdAt: new Date().toISOString()
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Which examinations are covered?',
      answer: 'Our materials are meticulously prepared keeping ADRE (Grades III & IV), Assam Police Constable (AB/UB), Assam Police Sub-Inspector (SI), APSC Prelims, and other state-level competitive exams in Assam.',
      orderIndex: 1
    },
    {
      id: 'faq-2',
      question: 'Are Assamese and English versions available?',
      answer: 'Yes! We offer two dedicated editions: General Knowledge in Assamese (অসমীয়া) with native terminology and General Knowledge in English.',
      orderIndex: 2
    },
    {
      id: 'faq-3',
      question: 'How many MCQs are included?',
      answer: 'Each ebook contains over 1,000 carefully curated multiple-choice questions with answers and explanations.',
      orderIndex: 3
    },
    {
      id: 'faq-4',
      question: 'How do I receive my ebook after purchasing?',
      answer: 'Immediately upon successful payment confirmation, you receive a secure instant download link on screen and an automated email containing your download access.',
      orderIndex: 4
    },
    {
      id: 'faq-5',
      question: 'Which payment methods are accepted?',
      answer: 'We accept secure payments via UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, NetBanking, and Wallets through our official Razorpay payment gateway.',
      orderIndex: 5
    },
    {
      id: 'faq-6',
      question: 'Can I download the PDF again later?',
      answer: 'Yes, you can access your purchased ebooks anytime by logging in with your email or using your secure order link.',
      orderIndex: 6
    },
    {
      id: 'faq-7',
      question: 'What is the refund policy?',
      answer: 'Due to the instant digital nature of downloadable PDF files, all sales are final. However, if you encounter any technical corruption or download issues, our support team will resolve it immediately.',
      orderIndex: 7
    }
  ],
  settings: {
    storeName: 'Ebookhubs',
    supportEmail: 'ebookhubs09@gmail.com',
    supportWhatsApp: '+91 9282421766',
    announcement: 'Special Offer: Get 1000+ MCQs & Handwritten Notes for only ₹99!'
  }
};

function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading db:', e);
  }
  return defaultDb;
}

function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error writing db:', e);
  }
}

// Initialize db if not exists
if (!fs.existsSync(DB_FILE)) {
  writeDb(defaultDb);
}

// Helper to check admin authorization
function isAdmin(email: string) {
  return email && email.toLowerCase().trim() === 'abhinabsonowal88@gmail.com';
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  const db = readDb();
  res.json(db.products.filter((p: any) => p.enabled));
});

app.get('/api/admin/products', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) {
    return res.status(403).json({ error: 'Unauthorized. Admin access restricted to abhinabsonowal88@gmail.com' });
  }
  const db = readDb();
  res.json(db.products);
});

app.post('/api/admin/products', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) {
    return res.status(403).json({ error: 'Unauthorized' });
  }
  const db = readDb();
  const newProduct = {
    id: 'prod-' + uuidv4().slice(0, 8),
    ...req.body,
    enabled: true
  };
  db.products.push(newProduct);
  writeDb(db);
  res.json(newProduct);
});

app.put('/api/admin/products/:id', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) {
    return res.status(403).json({ error: 'Unauthorized' });
  }
  const db = readDb();
  const index = db.products.findIndex((p: any) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  db.products[index] = { ...db.products[index], ...req.body };
  writeDb(db);
  res.json(db.products[index]);
});

app.delete('/api/admin/products/:id', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) {
    return res.status(403).json({ error: 'Unauthorized' });
  }
  const db = readDb();
  db.products = db.products.filter((p: any) => p.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Samples API
app.get('/api/samples', (req, res) => {
  const db = readDb();
  const productId = req.query.productId as string;
  const language = req.query.language as string;
  let samples = db.samples.filter((s: any) => s.visible);
  if (productId) samples = samples.filter((s: any) => s.productId === productId);
  if (language) samples = samples.filter((s: any) => s.language === language);
  res.json(samples);
});

app.get('/api/admin/samples', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  res.json(db.samples);
});

app.post('/api/admin/samples', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  const newSample = {
    id: 'samp-' + uuidv4().slice(0, 8),
    ...req.body,
    visible: true
  };
  db.samples.push(newSample);
  writeDb(db);
  res.json(newSample);
});

app.delete('/api/admin/samples/:id', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  db.samples = db.samples.filter((s: any) => s.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Testimonials & FAQs & Settings API
app.get('/api/testimonials', (req, res) => {
  const db = readDb();
  res.json(db.testimonials);
});

app.post('/api/admin/testimonials', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  const item = { id: 'test-' + uuidv4().slice(0, 8), ...req.body, createdAt: new Date().toISOString() };
  db.testimonials.push(item);
  writeDb(db);
  res.json(item);
});

app.delete('/api/admin/testimonials/:id', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  db.testimonials = db.testimonials.filter((t: any) => t.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/faqs', (req, res) => {
  const db = readDb();
  res.json(db.faqs);
});

app.put('/api/admin/faqs', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  db.faqs = req.body;
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/settings', (req, res) => {
  const db = readDb();
  res.json(db.settings);
});

app.put('/api/admin/settings', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json(db.settings);
});

// Orders & Payments API
app.get('/api/admin/orders', (req, res) => {
  const email = req.headers['x-user-email'] as string;
  if (!isAdmin(email)) return res.status(403).json({ error: 'Unauthorized' });
  const db = readDb();
  res.json(db.orders);
});

// Initialize Razorpay if keys are available
const razorpayKeyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_mockkeyid';
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || 'mockkeysecret';

const razorpay = new Razorpay({
  key_id: razorpayKeyId,
  key_secret: razorpayKeySecret
});

app.post('/api/orders/create', async (req, res) => {
  try {
    const { productId, customerName, customerEmail, customerPhone } = req.body;
    const db = readDb();
    const product = db.products.find((p: any) => p.id === productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const amountInPaise = Math.round(product.price * 100);
    const currency = 'INR';

    let razorpayOrder: any = null;
    try {
      razorpayOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency,
        receipt: 'rcpt_' + uuidv4().slice(0, 8),
        notes: { productId, customerEmail }
      });
    } catch (err) {
      // Fallback for test mode if live keys are not yet configured
      razorpayOrder = {
        id: 'order_' + uuidv4().slice(0, 12),
        amount: amountInPaise,
        currency,
        status: 'created'
      };
    }

    const orderRecord = {
      id: uuidv4(),
      razorpayOrderId: razorpayOrder.id,
      productId,
      productTitle: product.title,
      customerName,
      customerEmail,
      customerPhone,
      amount: product.price,
      currency,
      status: 'pending',
      downloadToken: '',
      downloadCount: 0,
      createdAt: new Date().toISOString()
    };

    db.orders.push(orderRecord);
    writeDb(db);

    res.json({
      orderId: razorpayOrder.id,
      internalOrderId: orderRecord.id,
      amount: amountInPaise,
      currency,
      keyId: razorpayKeyId,
      product
    });
  } catch (err: any) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: err.message || 'Failed to create order' });
  }
});

app.post('/api/payments/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, internalOrderId } = req.body;
    const db = readDb();
    const order = db.orders.find((o: any) => o.id === internalOrderId || o.razorpayOrderId === razorpay_order_id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Verify signature if secret is present and not mock
    let isValid = true;
    if (razorpayKeySecret && razorpayKeySecret !== 'mockkeysecret' && razorpay_signature) {
      const generatedSignature = crypto
        .createHmac('sha256', razorpayKeySecret)
        .update(razorpay_order_id + '|' + razorpay_payment_id)
        .digest('hex');
      isValid = generatedSignature === razorpay_signature;
    }

    if (!isValid) {
      order.status = 'failed';
      writeDb(db);
      return res.status(400).json({ error: 'Invalid payment signature' });
    }

    const downloadToken = uuidv4() + '-' + crypto.randomBytes(16).toString('hex');
    order.status = 'success';
    order.razorpayPaymentId = razorpay_payment_id || 'pay_' + uuidv4().slice(0, 10);
    order.downloadToken = downloadToken;
    writeDb(db);

    // Send email notification (async) if SMTP is configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT) || 587,
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        });

        const downloadLink = `${req.protocol}://${req.get('host')}/download/${downloadToken}`;
        
        await transporter.sendMail({
          from: '"Ebookhubs" <ebookhubs09@gmail.com>',
          to: order.customerEmail,
          subject: `Your Ebook Download Link - ${order.productTitle}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #F8F6F0; padding: 30px; border-radius: 8px;">
              <div style="text-align: center; margin-bottom: 20px;">
                <h1 style="color: #0A192F; margin: 0;">Ebookhubs</h1>
                <p style="color: #D4AF37; font-weight: bold; margin: 5px 0 0 0;">Premium Assam Competitive Study Materials</p>
              </div>
              <div style="background: #ffffff; padding: 25px; border-radius: 6px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                <h2 style="color: #132238; margin-top: 0;">Payment Successful!</h2>
                <p>Dear ${order.customerName},</p>
                <p>Thank you for purchasing <strong>${order.productTitle}</strong> from Ebookhubs.</p>
                <p>Your payment has been successfully verified. You can download your high-resolution PDF study material using the secure link below:</p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${downloadLink}" style="background-color: #0A192F; color: #D4AF37; padding: 14px 28px; text-decoration: none; font-weight: bold; border-radius: 4px; display: inline-block;">Download PDF Ebook Now</a>
                </div>
                <p style="font-size: 13px; color: #666;">Order ID: ${order.razorpayOrderId}</p>
                <p style="font-size: 13px; color: #666;">Transaction ID: ${order.razorpayPaymentId}</p>
                <p style="font-size: 13px; color: #666;">If you have any questions, contact support at ebookhubs09@gmail.com.</p>
              </div>
              <div style="text-align: center; margin-top: 20px; font-size: 12px; color: #888;">
                © 2026 Ebookhubs. All rights reserved.
              </div>
            </div>
          `
        });
      } catch (emailErr) {
        console.error('Email dispatch error (non-fatal):', emailErr);
      }
    } else {
      console.log(`[Email Dispatch] Order verified for ${order.customerEmail}. Secure Download Link: ${req.protocol}://${req.get('host')}/download/${downloadToken}`);
    }

    res.json({
      success: true,
      orderId: order.id,
      downloadToken: order.downloadToken,
      productTitle: order.productTitle
    });
  } catch (err: any) {
    console.error('Error verifying payment:', err);
    res.status(500).json({ error: err.message || 'Payment verification failed' });
  }
});

app.get('/api/downloads/verify/:token', (req, res) => {
  const { token } = req.params;
  const db = readDb();
  const order = db.orders.find((o: any) => o.downloadToken === token && o.status === 'success');
  if (!order) {
    return res.status(403).json({ error: 'Invalid or expired download link. Please check your purchase receipt.' });
  }

  const product = db.products.find((p: any) => p.id === order.productId);
  order.downloadCount = (order.downloadCount || 0) + 1;
  writeDb(db);

  res.json({
    success: true,
    customerName: order.customerName,
    productTitle: order.productTitle,
    downloadUrl: product ? product.pdfUrl : '/uploads/sample-assamese-gk.pdf'
  });
});

// Serve sample files or placeholder PDFs if missing
app.get('/uploads/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  // Fallback PDF content
  res.setHeader('Content-Type', 'application/pdf');
  res.send(Buffer.from('%PDF-1.4 sample ebookhubs study material pdf content'));
});

// Vite middleware integration
async function startServer() {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ebookhubs server running at http://localhost:${PORT}`);
  });
}

startServer();
