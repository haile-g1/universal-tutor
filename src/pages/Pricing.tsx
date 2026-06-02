import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Check, CreditCard, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Pricing = () => {
  const { user, upgradeToPremium, login } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async () => {
    if (!user) {
      toast.info('Please sign in first');
      navigate('/login');
      return;
    }

    setIsProcessing(true);
    // Simulate Stripe Checkout
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    upgradeToPremium();
    setIsProcessing(false);
    toast.success('Welcome to Premium! You now have full access.');
    navigate('/materials');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Choose Your Path to Success</h1>
          <p className="text-xl text-slate-600">Unlock premium study materials and accelerate your learning.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free Plan */}
          <Card className="border-slate-200 shadow-sm opacity-75">
            <CardHeader>
              <CardTitle>Basic</CardTitle>
              <CardDescription>Get started with free samples</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-slate-500 ml-1">/month</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-600 text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Limited access to Short Notes
                </li>
                <li className="flex items-center text-slate-600 text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Public Worked Exercises
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled>Current Plan</Button>
            </CardFooter>
          </Card>

          {/* Premium Plan */}
          <Card className="border-blue-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] uppercase font-bold px-3 py-1 transform translate-x-1 translate-y-2 rotate-45 hidden">
              Recommended
            </div>
            <CardHeader className="bg-blue-600 text-white">
              <CardTitle className="text-white">Premium</CardTitle>
              <CardDescription className="text-blue-100">Full access to all materials</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$19.99</span>
                <span className="text-blue-100 ml-1">/month</span>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <ul className="space-y-4">
                {[
                  'Full library of Short Notes',
                  'All Worked Exercises',
                  'Previous Exams archive',
                  'In-depth Video Lessons',
                  'Downloadable PDF materials',
                  'Priority course support',
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700 text-sm">
                    <Check className="h-4 w-4 text-blue-600 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleSubscribe} 
                disabled={isProcessing || user?.is_premium}
                className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Connecting to Stripe...
                  </>
                ) : user?.is_premium ? (
                  'Already Subscribed'
                ) : (
                  <>
                    <CreditCard className="mr-2 h-5 w-5" />
                    Subscribe Now
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-20 text-center">
          <p className="text-slate-500 text-sm">Trusted by students from over 50 universities worldwide.</p>
          <div className="mt-8 flex justify-center space-x-12 opacity-50 grayscale">
            <span className="font-bold text-xl italic">Stanford</span>
            <span className="font-bold text-xl italic">MIT</span>
            <span className="font-bold text-xl italic">Oxford</span>
            <span className="font-bold text-xl italic">Harvard</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;