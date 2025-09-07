'use client';
import { useState } from 'react';

export default function LearnerPage(){ 
  const [showAd, setShowAd] = useState(true);
  const [showStripeModal, setShowStripeModal] = useState(false);
  return (
    <div style={{minHeight:'100vh'}} className="bg-gray-50 p-8 font-sf">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">Learner Dashboard</h1>
          <p className="text-gray-600 mt-1">Apple-style UI — demo data</p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Readiness</h3>
            <div className="text-5xl font-bold text-center">72%</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Skills</h3>
            <ul className="list-disc ml-5">
              <li>SQL — 82%</li>
              <li>Python — 55%</li>
              <li>Communication — 62%</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Roadmap</h3>
            <ol className="list-decimal ml-5">
              <li>SQL basics (done)</li>
              <li>Python (in progress)</li>
              <li>Portfolio (pending)</li>
            </ol>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Persona Sessions</h3>
            <p>Interview practice — 2</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Recommendations</h3>
            <p>Google Data Analytics — Coursera</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Sponsored</h3>
            { showAd ? (
              <div className="p-4 bg-gray-100 rounded text-center">
                <div className="mb-2 font-medium">Ad Placeholder (Google AdSense)</div>
                <div className="text-sm text-gray-600">Sponsored content — configure ADSENSE_CLIENT_ID to enable real ads.</div>
                <div className="mt-3 flex justify-center gap-3">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={()=>setShowAd(false)}>Close Ad</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={()=>{ fetch('/api/ads/log', {method:'POST',headers:{'Content-Type':'application/json'}, body: JSON.stringify({userId:null, adId:'demo_ad', event:'clicked'})}); setShowAd(false); }}>Simulate Click</button>
                </div>
              </div>
            ) : <div>Ad closed</div>}
          </div>
        </div>

        <div className="mt-6">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="font-semibold mb-2">Upgrade</h3>
            <p>Upgrade to Premium to unlock coached sessions and priority reviews.</p>
            <div className="mt-3">
              <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={()=>setShowStripeModal(true)}>Demo Checkout (Stripe)</button>
              <div className="text-xs text-gray-500 mt-2">Stripe demo mode — configure STRIPE_SECRET_KEY to enable payments.</div>
            </div>
          </div>
        </div>

        { showStripeModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-2xl p-6 w-96">
              <h3 className="font-semibold mb-3">Stripe Demo Checkout</h3>
              <p className="text-sm text-gray-600">This is a demo modal. No real payment will be processed.</p>
              <div className="mt-4 flex justify-end gap-2">
                <button className="px-3 py-1 border rounded" onClick={()=>setShowStripeModal(false)}>Cancel</button>
                <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={()=>{ fetch('/api/payment/create',{method:'POST'}).then(()=>setShowStripeModal(false)); }}>Pay (Demo)</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
