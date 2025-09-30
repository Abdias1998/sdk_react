
import React from 'react';
import { FeexPayProvider, FeexPayButton } from '@feexpay/react-sdk';
import '@feexpay/react-sdk/style.css';


// --- Mocked FeexPay SDK Components ---
// In a real application, you would import these from '@feexpay/react-sdk'.
// For this showcase, we mock them to demonstrate the structure and props.



const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
    <pre className="bg-slate-800 text-white rounded-lg p-4 my-4 overflow-x-auto text-sm">
        <code>{code.trim()}</code>
    </pre>
);

const PaymentDemo: React.FC = () => {
  const handlePaymentCallback = (response: object) => {
    console.log('Payment callback received in parent component:', response);
  };

  const integrationCode = `
import { FeexPayProvider, FeexPayButton } from '@feexpay/react-sdk';

function MyPaymentComponent() {
  const handleCallback = (response) => {
    console.log("Payment successful!", response);
    // Handle post-payment logic here
  };

  return (
    <FeexPayProvider>
      <FeexPayButton
        amount={10}
        description="Test Payment"
        id={process.env.FEEXPAY_ID}
        token={process.env.FEEXPAY_TOKEN}
        customId="23455"
        mode="LIVE"
        currency="XOF"
        buttonClass="your-custom-tailwind-classes"
        callback={handleCallback}
      />
    </FeexPayProvider>
  );
}
  `;

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg border border-slate-200/80">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 text-center">
        Seamless Payments with FeexPay
      </h1>
      <p className="text-slate-600 text-lg mb-8 text-center max-w-2xl mx-auto">
        Integrate the FeexPay SDK into your React application with just a few lines of code. This demo showcases a live, interactive example.
    
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left side: Explanation */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">How It Works</h2>
          <div className="space-y-4 text-slate-600">
             <p>
                <strong>1. Wrap Your Component:</strong> Start by wrapping your payment section or entire app with the <code className="bg-slate-200 text-sm font-mono p-1 rounded">FeexPayProvider</code>.
            </p>
            <p>
                <strong>2. Add the Button:</strong> Use the <code className="bg-slate-200 text-sm font-mono p-1 rounded">FeexPayButton</code> component and pass the required props like amount, currency, and a callback function.
            </p>
             <p>
                <strong>3. Handle the Callback:</strong> The callback function receives the transaction response, allowing you to update your UI or backend accordingly.
            </p>
          </div>
          <h3 className="text-xl font-bold text-slate-800 pt-4">Example Code</h3>
          <CodeBlock code={integrationCode} />
        </div>

        {/* Right side: Interactive Demo */}
        <div className="bg-slate-100 p-8 rounded-lg border border-slate-200/80">
           <h2 className="text-2xl font-bold text-slate-800 mb-4 text-center">Live Demo</h2>
           <div className="space-y-2 text-slate-600 mb-6 text-center">
            <p className="font-semibold text-lg">Product: Test Payment</p>
            <p className="text-3xl font-bold text-blue-700">10 XOF</p>
           </div>
           
           <div className="mt-8">
            <FeexPayProvider>
                <FeexPayButton
                amount={10}
                id={import.meta.env.VITE_FEEXPAY_ID}
                token={import.meta.env.VITE_FEEXPAY_TOKEN}
                description="Test Payment"
                customId="23455"
                mode="LIVE"
                currency="XOF"
                callback={handlePaymentCallback}
                buttonClass="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center w-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                />
            </FeexPayProvider>
           </div>
         
        </div>
      </div>
    </div>
  );
};

export default PaymentDemo;
