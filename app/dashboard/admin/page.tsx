'use client';
import { useState } from 'react';
export default function AdminPage(){
  const [showAdPreview, setShowAdPreview] = useState(true);
  const [simulateRevenue, setSimulateRevenue] = useState(0);
  return (
    <div style={{minHeight:'100vh'}} className="bg-gray-50 p-8 font-sf">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">Admin Panel</h1>
          <p className="text-gray-600 mt-1">System & Monetization controls</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">System Events</h3>
            <table className="min-w-full text-sm">
              <tbody><tr><td>migration_run</td><td className="text-right">ok</td></tr><tr><td>seed_part_1</td><td className="text-right">ok</td></tr></tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Ads Preview</h3>
            { showAdPreview ? (
              <div className="p-4 bg-gray-100 rounded text-center">
                <div className="mb-2 font-medium">AdSense Placeholder</div>
                <div className="text-sm text-gray-600">No ADSENSE_CLIENT_ID set — showing demo ad.</div>
                <div className="mt-3">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={()=>{ fetch('/api/ads/log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId:null, adId:'admin_demo', event:'shown'})}); setShowAdPreview(false); }}>Simulate Impression</button>
                </div>
              </div>
            ) : <div>Ad dismissed</div> }
          </div>
        </div>

        <div className="mt-6 bg-white rounded-2xl p-6 shadow">
          <h3 className="font-semibold mb-2">Payments</h3>
          <p className="text-sm text-gray-600">Stripe Placeholder — STRIPE_SECRET_KEY not set.</p>
          <div className="mt-3">
            <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={()=>setSimulateRevenue(simulateRevenue+100)}>Simulate $100 Revenue</button>
            <div className="mt-2">Simulated Revenue: ${simulateRevenue}</div>
          </div>
        </div>

      </div>
    </div>
  );
}
