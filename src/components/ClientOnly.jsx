'use client';

import { useState, useEffect } from 'react';

const ClientOnly = ({ children, fallback = null }) => {
  const [hasMounted, setHasMounted] = useState(false);

  // This is the standard pattern for client-only rendering
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return fallback;
  }

  return children;
};

export default ClientOnly;