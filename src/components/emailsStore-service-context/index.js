import React from 'react';

const {
  Provider: EmailsStoreServiceProvider,
  Consumer: EmailsStoreServiceConsumer,
} = React.createContext();

export { EmailsStoreServiceProvider, EmailsStoreServiceConsumer };
