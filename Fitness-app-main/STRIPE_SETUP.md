# Stripe Payment Integration Setup

This guide will help you set up Stripe payments for the fitness app premium features.

## Prerequisites

1. A Stripe account (sign up at [stripe.com](https://stripe.com))
2. Node.js and npm installed
3. The fitness app project set up

## Setup Steps

### 1. Install Dependencies

The Stripe dependencies are already installed:
- `stripe` - Server-side Stripe SDK
- `@stripe/stripe-js` - Client-side Stripe SDK
- `@stripe/react-stripe-js` - React components for Stripe

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

### 3. Get Your Stripe Keys

1. Log in to your [Stripe Dashboard](https://dashboard.stripe.com)
2. Go to **Developers** > **API keys**
3. Copy your **Publishable key** and **Secret key**
4. Replace the placeholder values in your `.env.local` file

### 4. Set Up Webhooks (Optional but Recommended)

1. In your Stripe Dashboard, go to **Developers** > **Webhooks**
2. Click **Add endpoint**
3. Set the endpoint URL to: `https://your-domain.com/api/stripe/webhook`
4. Select the following events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copy the webhook signing secret and add it to your `.env.local` file

### 5. Test the Integration

1. Start your development server: `npm run dev`
2. Navigate to the premium page
3. Try the payment flow with Stripe's test card numbers:
   - **Success**: `4242 4242 4242 4242`
   - **Decline**: `4000 0000 0000 0002`
   - **Requires Authentication**: `4000 0025 0000 3155`

## Features

### Modern Payment Form
- Beautiful, responsive design
- Real-time card validation
- Secure payment processing
- Error handling and user feedback

### Plan Selection
- Monthly and annual subscription options
- Feature comparison
- Savings highlights
- Popular plan badges

### Security
- PCI compliant payment processing
- Secure webhook handling
- Client-side and server-side validation
- Error logging and monitoring

## Customization

### Styling
The payment form uses Tailwind CSS classes and can be customized by modifying:
- `components/premium/modern-stripe-payment.tsx`
- Card element styling in `CARD_ELEMENT_OPTIONS`

### Plans
Update the plans array in `modern-stripe-payment.tsx` to modify:
- Pricing
- Features
- Plan names
- Billing intervals

### Webhook Handling
Customize webhook processing in `app/api/stripe/webhook/route.ts`:
- Database updates
- Email notifications
- User access management
- Subscription lifecycle events

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Check your environment variables
   - Ensure you're using the correct keys for your environment (test/live)

2. **Webhook signature verification fails**
   - Verify your webhook secret
   - Check that the webhook URL is correct
   - Ensure HTTPS is used in production

3. **Payment fails**
   - Check the browser console for errors
   - Verify your Stripe account is active
   - Test with Stripe's test card numbers

### Debug Mode

Enable debug logging by adding to your `.env.local`:
```env
STRIPE_DEBUG=true
```

## Production Deployment

1. Switch to live Stripe keys
2. Update webhook endpoints to your production domain
3. Test the complete payment flow
4. Monitor webhook events in Stripe Dashboard
5. Set up error monitoring and logging

## Support

For Stripe-specific issues, refer to:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com)
- [Stripe Community](https://community.stripe.com)
