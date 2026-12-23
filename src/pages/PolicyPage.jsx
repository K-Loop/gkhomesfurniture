import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const POLICIES = {
  delivery: {
    title: 'Delivery Information',
    body: [
      'GK Homes Furniture offers Pan India Delivery coordination from our Factory Outlet in Raichur, Karnataka.',
      'Local deliveries in Raichur and surrounding districts are scheduled directly with our outlet team. Outstation deliveries are packed securely and dispatched via trusted logistics partners.',
      'Delivery timelines and shipping charges depend on product dimensions and destination PIN code. Confirm exact schedules at the Factory Outlet near Station Road.',
    ],
  },
  returns: {
    title: 'Return Policy',
    body: [
      'We inspect every sofa, bed, mattress, and dining set before dispatch to ensure factory-outlet quality standards.',
      'If an item arrives with transit damage or a manufacturing defect, please report it immediately at delivery or contact our Raichur outlet team for inspection and resolution.',
      'Custom-upholstered or made-to-order dimensions are confirmed at the time of order placement.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'GK Homes Furniture respects your privacy. Any contact or delivery details shared with our Factory Outlet are used strictly for order coordination, delivery scheduling, and customer support.',
      'Your cart and wishlist items on this website are stored locally in your browser for convenience.',
    ],
  },
};

export default function PolicyPage() {
  const { type } = useParams();
  const policy = POLICIES[type] || POLICIES.delivery;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [type]);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 min-h-[65vh]">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#062B52] hover:text-[#D9A51F] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="rounded-2xl bg-white border border-[#EADBC8] p-7 sm:p-10 shadow-sm">
        <p className="font-script-brand text-2xl text-[#D9A51F] mb-1">
          Customer Support
        </p>
        <h1 className="font-heading-brand font-extrabold text-2xl sm:text-3xl text-[#062B52] mb-5">
          {policy.title}
        </h1>
        <div className="space-y-4 text-sm text-[#062B52]/80 leading-relaxed">
          {policy.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </main>
  );
}
