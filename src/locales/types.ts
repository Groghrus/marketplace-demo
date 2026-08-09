export type Locale = "ru" | "en";

export type Translation = {
  nav: {
    catalog: string;
    cart: string;
    profile: string;
    favorites: string;
    moderation: string;
  };
  page: {
    catalog: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      priceFrom: string;
      priceTo: string;
      minPrice: string;
      maxPrice: string;
      sortBy: string;
      sortNewest: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      sortRating: string;
      noResults: string;
      noProducts: string;
      loadMore: string;
      ratingAny: string;
      error: string;
      errorRetry: string;
    };
    product: {
      addToCart: string;
      addedToCart: string;
      reviews: string;
      description: string;
      seller: string;
      allSellerProducts: string;
      similarProducts: string;
      outOfStock: string;
      inStock: string;
      rating: string;
      writeReview: string;
      yourName: string;
      yourReview: string;
      reviewSubmitted: string;
      reviewSort: string;
      reviewNewest: string;
      reviewHighest: string;
      reviewLowest: string;
      attachPhoto: string;
      photoAttached: string;
    };
    cart: {
      title: string;
      empty: string;
      total: string;
      checkout: string;
      clearCart: string;
      remove: string;
      quantity: string;
      summary: string;
      continueShopping: string;
    };
    checkout: {
      title: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      addressLabel: string;
      paymentLabel: string;
      paymentCash: string;
      paymentCard: string;
      placeOrder: string;
      placing: string;
      orderSuccess: string;
      orderNumber: string;
      backToCatalog: string;
    };
    profile: {
      title: string;
      orders: string;
      favorites: string;
      settings: string;
      noOrders: string;
      noFavorites: string;
      totalSpent: string;
      logout: string;
    };
    seller: {
      products: string;
      joined: string;
      allProducts: string;
    };
    moderation: {
      title: string;
      approve: string;
      reject: string;
      noPending: string;
      approved: string;
      rejected: string;
    };
  };
  toast: {
    addedToCart: string;
    removedFromCart: string;
    orderPlaced: string;
    addedToFavorites: string;
    removedFromFavorites: string;
    reviewApproved: string;
    reviewRejected: string;
  };
  empty: {
    noProducts: string;
    noOrders: string;
    noFavorites: string;
    noReviews: string;
  };
  actions: {
    cancel: string;
    save: string;
    delete: string;
    close: string;
    back: string;
  };
};
