/**
 * Local copy of every site-content section's defaults. Mirrors `defaults` in the
 * backend registry (BigBakeBatter-backend/src/content/sections.js) and is used as
 * the fallback when GET /content is unavailable or predates a section/field, so
 * the site never renders empty. Keep it in sync with the backend registry.
 */
export const SITE_DEFAULTS = {
  "home.merch": {
    "occasionTitle": "Shop by occasion",
    "occasionTiles": [
      {
        "category": "Birthday",
        "label": ""
      },
      {
        "category": "Anniversary",
        "label": ""
      },
      {
        "category": "Cupcakes",
        "label": ""
      },
      {
        "category": "Cheesecakes",
        "label": ""
      }
    ],
    "occasionLink": "Browse all occasions",
    "occasionLinkTo": "/shop",
    "bestTitle": "Bestsellers this week",
    "bestLink": "See all bestsellers",
    "bestLinkTo": "/shop",
    "valueTitle": "Under ₹650 · everyday bakes",
    "valueMaxPrice": 650,
    "valueLink": "See more value picks",
    "valueLinkTo": "/shop",
    "vegTitle": "100% pure veg, no exceptions",
    "vegLink": "Explore the full menu",
    "vegLinkTo": "/shop"
  },
  "home.trust": {
    "items": [
      {
        "icon": "truck",
        "title": "Same-day delivery",
        "sub": "Order before 2 PM"
      },
      {
        "icon": "sparkles",
        "title": "Baked fresh daily",
        "sub": "No preservatives, ever"
      },
      {
        "icon": "veg",
        "title": "100% Pure Veg & Eggless",
        "sub": "Every single cake, always"
      },
      {
        "icon": "star",
        "title": "4.9 average rating",
        "sub": "From 2,400+ orders"
      }
    ]
  },
  "home.featured": {
    "kicker": "Handpicked",
    "title": "This week's featured cakes",
    "sub": "Bakes our kitchen is particularly proud of right now — swipe to see them all.",
    "linkLabel": "View all cakes",
    "linkTo": "/shop"
  },
  "home.occasions": {
    "kicker": "Shop by occasion",
    "title": "Every celebration, covered"
  },
  "home.categories": {
    "kicker": "Browse",
    "title": "Shop by category"
  },
  "home.bestsellers": {
    "kicker": "Loved most",
    "title": "Bestsellers this month",
    "sub": "Ranked by what actually left the kitchen."
  },
  "home.flavours": {
    "kicker": "Signature flavours",
    "title": "Pick a flavour, we'll do the rest"
  },
  "home.customBand": {
    "kicker": "Custom cakes",
    "title": "Your idea, built by our bakers",
    "text": "Send a sketch, a screenshot or a sentence describing the celebration. We come back within 24 hours with a design and a fixed quote — no obligation.",
    "points": [
      {
        "icon": "camera",
        "text": "Reference photos"
      },
      {
        "icon": "clock",
        "text": "24-hour quote"
      },
      {
        "icon": "gift",
        "text": "Tiers & fondant"
      }
    ],
    "primaryLabel": "Create your cake",
    "primaryLink": "/custom",
    "secondaryLabel": "See a wedding build",
    "secondaryLink": "/blog",
    "image": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1600&q=72",
    "imageAlt": "Custom wedding cake"
  },
  "home.corporateBand": {
    "kicker": "For your workplace",
    "title": "Corporate cakes & bulk gifting",
    "text": "Office birthdays, team milestones, festive hampers or a client thank-you — order in bulk with company branding, a dedicated account manager and a GST invoice, delivered on your schedule.",
    "points": [
      {
        "icon": "pkg",
        "text": "Bulk & recurring orders"
      },
      {
        "icon": "gem",
        "text": "Logo & branded toppers"
      },
      {
        "icon": "news",
        "text": "GST invoicing"
      }
    ],
    "buttonLabel": "Explore corporate cakes",
    "buttonLink": "/corporate-cakes",
    "image": "https://images.unsplash.com/photo-1733119673475-c7a31c393d42?auto=format&fit=crop&w=1600&q=72",
    "imageAlt": "Office team celebrating with cake"
  },
  "home.steps": {
    "kicker": "How it works",
    "title": "From cart to candles in four steps",
    "steps": [
      {
        "title": "Pick your cake",
        "text": "Thirty-two signature bakes across twelve categories."
      },
      {
        "title": "Choose weight & date",
        "text": "Add a message, pick a date and a two-hour slot."
      },
      {
        "title": "Pay securely",
        "text": "UPI, card or net banking."
      },
      {
        "title": "Freshly delivered",
        "text": "Baked that morning, boxed cold, on time."
      }
    ]
  },
  "home.reviews": {
    "kicker": "Reviews",
    "title": "What people say after the party",
    "sub": "2,417 delivered orders and counting."
  },
  "home.journal": {
    "kicker": "From the journal",
    "title": "Cake notes & kitchen stories",
    "linkLabel": "Read the blog",
    "linkTo": "/blog"
  },
  "home.faq": {
    "kicker": "Questions",
    "title": "Everything you might ask before ordering",
    "intro": "Still unsure?",
    "callPrefix": "Call us on",
    "outro": "— a human answers between 9 AM and 9 PM.",
    "buttonLabel": "Contact us",
    "buttonLink": "/contact"
  },
  "home.newsletter": {
    "kicker": "Stay in the loop",
    "title": "Seasonal bakes, first",
    "text": "One email a month: new flavours, festival specials and the occasional discount code."
  },
  "layout.nav": {
    "headerBefore": [
      {
        "label": "Home",
        "to": "/"
      }
    ],
    "shopLabel": "Shop",
    "shopAllLabel": "View all cakes",
    "headerAfter": [
      {
        "label": "Custom Cakes",
        "to": "/custom"
      },
      {
        "label": "Corporate Cakes",
        "to": "/corporate-cakes"
      },
      {
        "label": "About",
        "to": "/about"
      },
      {
        "label": "Blog",
        "to": "/blog"
      },
      {
        "label": "Track Order",
        "to": "/track"
      }
    ],
    "mobileBefore": [
      {
        "label": "Home",
        "to": "/",
        "icon": "home"
      }
    ],
    "mobileAfter": [
      {
        "label": "Custom Cakes",
        "to": "/custom",
        "icon": "sparkles"
      },
      {
        "label": "Corporate Cakes",
        "to": "/corporate-cakes",
        "icon": "pkg"
      },
      {
        "label": "About",
        "to": "/about",
        "icon": "info"
      },
      {
        "label": "Blog",
        "to": "/blog",
        "icon": "news"
      },
      {
        "label": "Account",
        "to": "/account",
        "icon": "user"
      },
      {
        "label": "Wishlist",
        "to": "/wishlist",
        "icon": "heart"
      },
      {
        "label": "FAQ",
        "to": "/faq",
        "icon": "msg"
      },
      {
        "label": "Contact",
        "to": "/contact",
        "icon": "phone"
      }
    ],
    "mobileButton": "Shop all cakes"
  },
  "layout.footer": {
    "blurb": "Delhi-NCR's homemade cake specialists since {since} — design-led birthday cakes, muffins and more, baked hot-n-fresh and delivered with 100% freshness intact.",
    "address": "Bisrakh Jalalpur, Greater Noida West, UP 201306",
    "shopHeading": "Shop",
    "shopAllLabel": "All cakes",
    "companyHeading": "Company",
    "companyLinks": [
      {
        "label": "About us",
        "to": "/about"
      },
      {
        "label": "Blog",
        "to": "/blog"
      },
      {
        "label": "Custom cakes",
        "to": "/custom"
      },
      {
        "label": "Corporate cakes",
        "to": "/corporate-cakes"
      },
      {
        "label": "Contact",
        "to": "/contact"
      },
      {
        "label": "FAQ",
        "to": "/faq"
      },
      {
        "label": "Careers",
        "to": "/careers"
      }
    ],
    "helpHeading": "Help",
    "helpLinks": [
      {
        "label": "Track your order",
        "to": "/track"
      },
      {
        "label": "My orders",
        "to": "/orders"
      },
      {
        "label": "Privacy policy",
        "to": "/privacy"
      },
      {
        "label": "Terms & conditions",
        "to": "/terms"
      },
      {
        "label": "Refunds & cancellations",
        "to": "/refund-policy"
      },
      {
        "label": "Shipping & delivery",
        "to": "/shipping-policy"
      }
    ],
    "copyright": "© {year} BigBakeBatter. All rights reserved.",
    "paymentMarks": [
      {
        "label": "UPI"
      },
      {
        "label": "VISA"
      },
      {
        "label": "Mastercard"
      },
      {
        "label": "Net Banking"
      }
    ]
  },
  "shop.head": {
    "title": "All cakes & desserts",
    "sub": "100% pure veg, always eggless — {count} bakes to choose from."
  },
  "product.page": {
    "vegLabel": "100% Pure Veg",
    "categoryLabel": "Category",
    "specs": [
      {
        "label": "Dietary",
        "value": "Eggless · Pure veg"
      },
      {
        "label": "Delivery",
        "value": "Same-day before 2 PM"
      }
    ],
    "availabilityLabel": "Availability",
    "descriptionTab": "Description",
    "ingredientsTab": "Ingredients & care",
    "ingredients": "Made with refined flour, dairy cream, sugar and natural flavouring — completely eggless. Baked without preservatives.\n\nRefrigerate until an hour before serving. Best enjoyed within 24 hours of delivery.",
    "deliveryTab": "Delivery",
    "delivery": "Order before 2 PM for same-day delivery in serviceable areas. Pick a slot at checkout — we'll text you when the rider is on the way.\n\nCash on delivery is not available; pay securely online via UPI, card or net banking.",
    "reviewsTab": "Reviews",
    "relatedKicker": "You may also like",
    "relatedTitle": "More from this category",
    "notFoundTitle": "Cake not found",
    "notFoundText": "That one may have sold out for good. Have a look at the rest of the menu.",
    "notFoundButton": "Back to shop"
  },
  "about.page": {
    "kicker": "Our story",
    "title": "A small kitchen that refuses to bake ahead",
    "intro": "BigBakeBatter started in {since} with one oven, one recipe book and a stubborn rule we still keep: nothing leaves the kitchen that was not baked that morning.",
    "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=72",
    "imageAlt": "Our kitchen",
    "storyKicker": "Why we exist",
    "storyTitle": "Fresh is a schedule, not a slogan",
    "storyText": "Most cake shops bake in bulk and hold stock for days. We bake to order, in small batches, starting at five in the morning. It makes the operation harder and the cake better — and it is the whole reason we cap how many orders we take in a day.\n\nEverything is made in-house: sponges, fillings, ganache, even the praline in the butterscotch. No mixes, no preservatives, no shortcuts we would not tell you about.",
    "badges": [
      {
        "icon": "cake",
        "label": "Baked in-house"
      },
      {
        "icon": "leaf",
        "label": "No preservatives"
      },
      {
        "icon": "truck",
        "label": "Delivered chilled"
      }
    ],
    "stats": [
      {
        "value": "{products}+",
        "label": "Signature cakes"
      },
      {
        "value": "2,417",
        "label": "Orders delivered"
      },
      {
        "value": "4.9",
        "label": "Average rating"
      },
      {
        "value": "5 AM",
        "label": "Ovens on"
      }
    ],
    "valuesKicker": "What we promise",
    "valuesTitle": "Three things we will not compromise on",
    "values": [
      {
        "icon": "leaf",
        "title": "Fresh ingredients",
        "text": "Real cream, real butter, real fruit. If an ingredient is out of season, the cake comes off the menu until it is back."
      },
      {
        "icon": "sun",
        "title": "Same-day baking",
        "text": "Every order is assembled from that morning's bake. Nothing is frozen and nothing is held over to the next day."
      },
      {
        "icon": "check",
        "title": "Customer promise",
        "text": "If a cake arrives damaged or late, we re-bake it or refund it. No forms, no argument — just tell us."
      }
    ],
    "reviewsKicker": "In their words",
    "reviewsTitle": "What customers say",
    "visitKicker": "Visit us",
    "visitTitle": "Come by the bakehouse",
    "visitText": "{address}. Open {hours}.",
    "visitButton": "Contact us",
    "visitButtonLink": "/contact",
    "visitImage": "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=1600&q=72",
    "visitImageAlt": "Bakehouse"
  },
  "corporate.page": {
    "heroImages": [
      {
        "image": "https://images.unsplash.com/photo-1733119673501-20e57711ef84?auto=format&fit=crop&w=1600&q=72",
        "alt": "Office team celebrating with cake"
      },
      {
        "image": "https://images.unsplash.com/photo-1733119673475-c7a31c393d42?auto=format&fit=crop&w=1600&q=72",
        "alt": "Colleagues gathered around a birthday cake"
      },
      {
        "image": "https://images.unsplash.com/photo-1758520144658-c87be518b87e?auto=format&fit=crop&w=1600&q=72",
        "alt": "Office workers celebrating with cake and gifts"
      }
    ],
    "kicker": "For teams & businesses",
    "title": "Corporate cakes & bulk gifting, done properly",
    "text": "Office birthdays, festive hampers, launches and client thank-yous — ordered in bulk, branded, and delivered across Delhi-NCR on your schedule.",
    "perks": [
      {
        "icon": "pkg",
        "text": "Bulk & recurring orders"
      },
      {
        "icon": "gem",
        "text": "Branded & custom toppers"
      },
      {
        "icon": "user",
        "text": "A dedicated account manager"
      },
      {
        "icon": "news",
        "text": "GST invoicing on every order"
      }
    ],
    "formTitle": "Get a bulk quote",
    "formText": "Share a rough brief — we’ll come back with pricing within one business day.",
    "budgets": [
      {
        "label": "Under ₹10,000"
      },
      {
        "label": "₹10,000 – ₹25,000"
      },
      {
        "label": "₹25,000 – ₹50,000"
      },
      {
        "label": "₹50,000+"
      }
    ],
    "submitLabel": "Send enquiry",
    "formNote": "No obligation — we reply with a quote, you decide after.",
    "thanksTitle": "Thanks, {name}!",
    "thanksText": "Your corporate enquiry has been sent. Our team will reach out with options and a quote within one business day.",
    "features": [
      {
        "icon": "pkg",
        "title": "Bulk & recurring orders",
        "text": "From a dozen desk-side cupcakes to a 200-box festive hamper drop — scaled without compromising on freshness."
      },
      {
        "icon": "gem",
        "title": "Branded & custom toppers",
        "text": "Company logo toppers, branded packaging and personalised messaging for launches, milestones and client gifting."
      },
      {
        "icon": "user",
        "title": "A dedicated account manager",
        "text": "One point of contact for every order, quote and delivery — no re-explaining your requirement each time."
      },
      {
        "icon": "news",
        "title": "GST invoicing",
        "text": "Proper GST-compliant invoices for every order, so your finance team never has to chase paperwork."
      }
    ],
    "productsKicker": "Popular for offices",
    "productsTitle": "Built for sharing",
    "productsText": "Boxes, jars and towers that travel well and split cleanly for a desk or a boardroom."
  },
  "custom.page": {
    "title": "Create your custom cake",
    "intro": "Tell us your idea — our bakers design and quote it within 24 hours.",
    "eyebrow": "Custom cakes",
    "heroImages": [
      {
        "image": "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=1600&q=72",
        "alt": "Hand-piped floral buttercream cake"
      },
      {
        "image": "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1600&q=72",
        "alt": "Custom celebration cake"
      },
      {
        "image": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1600&q=72",
        "alt": "Custom cake made to order"
      }
    ],
    "kicker": "Made just for you",
    "slideTitle": "Your idea, baked from scratch",
    "slideText": "Themes, tiers, photo prints or a flavour you can’t find anywhere else — tell us what you have in mind and our bakers will design it with you.",
    "perks": [
      {
        "icon": "edit",
        "text": "Free design consultation"
      },
      {
        "icon": "eggoff",
        "text": "Eggless on request"
      },
      {
        "icon": "clock",
        "text": "Quote within 24 hours"
      },
      {
        "icon": "truck",
        "text": "Delivered across Delhi-NCR"
      }
    ],
    "steps": [
      {
        "label": "Occasion",
        "question": "What's the occasion?"
      },
      {
        "label": "Date",
        "question": "When do you need it delivered?"
      },
      {
        "label": "Guests",
        "question": "How many guests?"
      },
      {
        "label": "Budget",
        "question": "What's your budget?"
      },
      {
        "label": "Requirements",
        "question": "Describe what you have in mind"
      },
      {
        "label": "Inspiration",
        "question": "Inspiration photos (optional)"
      },
      {
        "label": "Review",
        "question": ""
      }
    ],
    "occasions": [
      {
        "label": "Birthday"
      },
      {
        "label": "Anniversary"
      },
      {
        "label": "Wedding"
      },
      {
        "label": "Baby Shower"
      },
      {
        "label": "Corporate"
      },
      {
        "label": "Other"
      }
    ],
    "guestRanges": [
      {
        "label": "Under 10"
      },
      {
        "label": "10–20"
      },
      {
        "label": "20–40"
      },
      {
        "label": "40–60"
      },
      {
        "label": "60+"
      }
    ],
    "budgets": [
      {
        "label": "Under ₹1,500"
      },
      {
        "label": "₹1,500 – ₹3,000"
      },
      {
        "label": "₹3,000 – ₹5,000"
      },
      {
        "label": "₹5,000 – ₹8,000"
      },
      {
        "label": "₹8,000+"
      }
    ],
    "briefPlaceholder": "Flavour, size, theme, colours, message on the cake...",
    "uploadText": "Click to upload reference photos",
    "thanksTitle": "Thanks, {name}!",
    "thanksText": "Your custom cake enquiry has been sent. Our bakers will get back to you with a design and a quote within 24 hours."
  },
  "corporate.clients": {
    "kicker": "Trusted by teams across Delhi-NCR",
    "title": "Companies that celebrate with us",
    "text": "Office birthdays, festive gifting and client thank-yous for these teams.",
    "clients": [
      {
        "name": "Contoso",
        "logo": "",
        "url": ""
      },
      {
        "name": "Northwind Traders",
        "logo": "",
        "url": ""
      },
      {
        "name": "Fabrikam",
        "logo": "",
        "url": ""
      },
      {
        "name": "Adventure Works",
        "logo": "",
        "url": ""
      },
      {
        "name": "Tailspin Toys",
        "logo": "",
        "url": ""
      },
      {
        "name": "Woodgrove Bank",
        "logo": "",
        "url": ""
      },
      {
        "name": "Litware",
        "logo": "",
        "url": ""
      },
      {
        "name": "Proseware",
        "logo": "",
        "url": ""
      }
    ]
  },
  "instagram.feed": {
    "kicker": "Fresh from our kitchen",
    "title": "Follow us on Instagram",
    "handle": "@bigbakebatter",
    "buttonLabel": "Follow on Instagram",
    "posts": [
      {
        "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=72",
        "caption": "Belgian chocolate truffle, layered and glazed this morning 🍫"
      },
      {
        "image": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=1600&q=72",
        "caption": "Red velvet with our cream cheese frosting — a birthday favourite ❤️"
      },
      {
        "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1600&q=72",
        "caption": "Fresh berry cream cake, sliced and ready to share 🍓"
      },
      {
        "image": "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=1600&q=72",
        "caption": "Floral buttercream cake, piped by hand 🌸"
      },
      {
        "image": "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1600&q=72",
        "caption": "Sprinkle cupcakes packed for a kids’ party 🧁"
      },
      {
        "image": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1600&q=72",
        "caption": "Ice-cream drip cake for a birthday that needed extra fun 🍦"
      },
      {
        "image": "https://images.unsplash.com/photo-1607478900766-efe13248b125?auto=format&fit=crop&w=1600&q=72",
        "caption": "Swirled cupcakes in party colours, frosted to order 🎉"
      }
    ]
  },
  "contact.page": {
    "title": "Get in touch",
    "intro": "Questions about an order, a custom cake, or anything else — we're here.",
    "formTitle": "Send us a message",
    "formSubtitle": "We usually reply within a few hours.",
    "sentText": "We've received your message and will reply soon.",
    "infoTitle": "Our bakehouse",
    "hours": "9 AM – 9 PM, all days",
    "directionsLabel": "Get directions",
    "deliveryNote": "We deliver same-day across Greater Noida West, Noida, Delhi and Ghaziabad — order before 2 PM."
  },
  "login.page": {
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=72",
    "imageAlt": "Fresh cakes",
    "title": "Fresh cakes, delivered right",
    "perks": [
      {
        "text": "Track orders in real time"
      },
      {
        "text": "Save addresses for faster checkout"
      },
      {
        "text": "Reorder favourites in one tap"
      }
    ],
    "signinTitle": "Welcome back",
    "signinText": "Sign in to track orders and checkout faster.",
    "signupTitle": "Create your account",
    "signupText": "Join to save addresses and track your orders."
  },
  "faq.page": {
    "title": "Frequently asked questions",
    "intro": "Everything about ordering, delivery and our eggless kitchen.",
    "ctaTitle": "Still stuck?",
    "ctaText": "Our team replies within a day, usually much sooner.",
    "ctaButton": "Contact us",
    "ctaLink": "/contact"
  },
  "blog.page": {
    "kicker": "Our journal",
    "title": "Cake notes & kitchen stories",
    "intro": "Baking guides, behind-the-scenes and everything cake care.",
    "allLabel": "All posts",
    "readLabel": "Read article",
    "emptyText": "No posts in this category yet.",
    "loadMoreLabel": "Load More Blogs"
  },
  "blog.article": {
    "author": "BigBakeBatter Kitchen",
    "authorInitials": "BB",
    "closing": "If you have questions about a specific cake or occasion, our team is always happy to help — reach out through the [contact page](/contact) or start a [custom cake enquiry](/custom).",
    "shareLabel": "Share this article",
    "commentsEmpty": "Be the first to share your thoughts on this article.",
    "relatedKicker": "The journal",
    "relatedTitle": "Keep reading",
    "relatedLinkLabel": "All articles",
    "notFoundTitle": "Article not found",
    "notFoundButton": "Back to blog"
  },
  "track.page": {
    "title": "Track your order",
    "intro": "Enter your order ID to see live status.",
    "placeholder": "e.g. #BB1048",
    "buttonLabel": "Track",
    "notFoundTitle": "Order not found",
    "notFoundText": "Double check the order ID and try again.",
    "steps": [
      {
        "label": "Order placed",
        "text": "We have received your order and it is queued for baking."
      },
      {
        "label": "In the kitchen",
        "text": "Your cake is being freshly baked and decorated."
      },
      {
        "label": "Out for delivery",
        "text": "Your rider has picked up the order and is on the way."
      },
      {
        "label": "Delivered",
        "text": "Delivered — enjoy!"
      }
    ],
    "cancelledLabel": "Order cancelled",
    "detailsTitle": "Delivery details",
    "courierTitle": "Courier tracking",
    "courierLabel": "Courier",
    "awbLabel": "Tracking number",
    "etdLabel": "Expected delivery",
    "courierButton": "Track on courier site",
    "scansEmpty": "The courier has not scanned your parcel yet — updates appear here as soon as it moves.",
    "scansShowAll": "Show all updates",
    "scansShowLess": "Show fewer",
    "updatedLabel": "Last updated"
  },
  "legal.privacy": {
    "title": "Privacy policy",
    "updated": "Last updated: 1 August 2026",
    "body": "## What we collect\n\nWhen you place an order or create an account, we collect your name, email, phone number and delivery address — only what's needed to bake, pack and deliver your order.\n\n## How we use it\n\n- To process and deliver your orders\n- To send order updates via email or SMS\n- To respond to enquiries and custom cake requests\n- To improve our menu and service, in aggregate and anonymised form\n\n## Payment information\n\nAll payments are processed by our secure payment gateway partner. We never store your card, UPI or net-banking credentials on our servers.\n\n## Sharing your information\n\nWe share delivery details with our riders solely to complete your delivery. We do not sell your personal information to third parties.\n\n## Your choices\n\nYou can update or delete your account information at any time from your account page, or by writing to hello@bigbakebatter.com."
  },
  "legal.terms": {
    "title": "Terms & conditions",
    "updated": "Last updated: 1 August 2026",
    "body": "## Orders\n\nOrders are confirmed once payment is received. Orders placed before 2 PM qualify for same-day delivery within our serviceable areas; orders after the cut-off are scheduled for the next available slot.\n\n## Payments\n\nWe accept UPI, credit and debit cards, and net banking through our secure payment partner. Cash on delivery is not available on any order.\n\n## Cancellations & refunds\n\n- Orders can be cancelled free of charge up to 4 hours before the scheduled delivery slot.\n- Custom cake enquiries can be withdrawn any time before the advance payment is made.\n- Approved refunds are processed to the original payment method within 5–7 business days.\n\n## Product information\n\nEvery item on our menu is 100% eggless and vegetarian. Photos are for illustration — actual designs may vary slightly, especially for custom orders.\n\n## Liability\n\nWe take care to package every order for safe transit but cannot be held responsible for damage caused after delivery is accepted."
  },
  "legal.refund": {
    "title": "Refunds & cancellations",
    "updated": "Last updated: 13 December 2026",
    "body": "## Cancelling an order\n\nOrders can be cancelled free of charge up to 4 hours before the scheduled delivery slot. To cancel, contact us with your order ID.\n\n## Custom cakes\n\nCustom cake enquiries can be withdrawn any time before the advance payment is made.\n\n## Refunds\n\nApproved refunds are processed to the original payment method within 5–7 business days.\n\n## Damaged or wrong orders\n\nIf your order arrives damaged or is not what you ordered, contact us as soon as possible with your order ID and a photo."
  },
  "legal.shipping": {
    "title": "Shipping & delivery",
    "updated": "Last updated: 13 December 2026",
    "body": "## Where we deliver\n\nWe deliver within our serviceable areas. Enter your pincode at checkout to confirm that we can reach you.\n\n## When we deliver\n\nOrders placed before 2 PM qualify for same-day delivery within our serviceable areas. You choose a delivery date and time slot at checkout.\n\n## Delivery charges\n\nThe delivery charge for your address is shown at checkout before you pay.\n\n## Receiving your order\n\nPlease make sure someone is available to receive the cake, and refrigerate it soon after delivery."
  },
  "careers.page": {
    "kicker": "Join the kitchen",
    "title": "Careers at BigBakeBatter",
    "intro": "We are a homemade-cake kitchen that cares about doing things properly. If you love baking, decorating or looking after customers, we would like to hear from you.",
    "openingsTitle": "Open positions",
    "openings": [],
    "emptyText": "We have no open positions right now, but you are welcome to send us your resume.",
    "applyLabel": "Email your resume",
    "applyEmail": ""
  },
  "notFound.page": {
    "title": "Page not found",
    "text": "Sorry, we couldn't find that page. It may have moved, or the link may be mistyped — but there are plenty of fresh cakes waiting.",
    "homeLabel": "Back to home",
    "shopLabel": "Browse cakes"
  }
};
