import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export const runtime = 'nodejs';

/**
 * @param {Request} request - Next.js Request ऑब्जेक्ट
 */
export async function POST(request) {
    try {
        const body = await request.json();

        if (!body.full_name || !body.email_address) {
            return NextResponse.json({ ok: false, error: 'Full Name and Email are required fields.' }, { status: 400 });
        }
        const pool = getPool();

        const {
            full_name,
            business_type,
            company_name,
            business_website_portfolio,
            email_address,
            country_city_state,
            phone_number,
            business_address
        } = body;

        const query = `
            INSERT INTO partner_applications (
                full_name, 
                business_type, 
                company_name, 
                business_website_portfolio, 
                email_address, 
                country_city_state, 
                phone_number, 
                business_address
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            full_name || '',
            business_type || null,
            company_name || null,
            business_website_portfolio || null,
            email_address,
            country_city_state || null,
            phone_number || null,
            business_address || null
        ];

        const [result] = await pool.execute(query, values);

        return NextResponse.json({ ok: true, id: result.insertId }, { status: 201 });

    } catch (error) {
        console.error('API POST Error:', error.message);
        
        if (error.code === 'ER_DUP_ENTRY') {
             return NextResponse.json({ ok: false, error: 'This email address is already registered as a partner.' }, { status: 409 });
        }

        const message = process.env.NODE_ENV === 'production' ? 'Server error' : (error?.message || 'Failed to submit application.');
        return NextResponse.json({ ok: false, error: message }, { status: 500 });

    }
}

// --- GET (सभी एप्लीकेशन fetch करें) ---

/**
 * सभी पार्टनर एप्लीकेशन्स को fetch करने के लिए GET API
 * @param {Request} request - Next.js Request ऑब्जेक्ट
 */
export async function GET(request) {
    try {
        const pool = getPool();

        const query = 'SELECT * FROM partner_applications ORDER BY application_date DESC';
        
        const [rows] = await pool.execute(query);

        return NextResponse.json({ ok: true, data: rows }, { status: 200 });

    } catch (error) {
        console.error('API GET Error:', error.message);
        const message = process.env.NODE_ENV === 'production' ? 'Server error' : (error?.message || 'Failed to fetch partner applications.');
        return NextResponse.json({ ok: false, error: message }, { status: 500 });

    }
}
