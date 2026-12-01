const media = new URL(process.env.STRAPI_URL || 'https://strapi.trico-ontheroad.com');

export default {
  poweredByHeader: false,
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [{
      protocol: media.protocol.slice(0, -1),
      hostname: media.hostname,
      port: media.port,
      pathname: media.pathname.replace(/\/$/, '') + '/uploads/**',
    }],
  },
};
