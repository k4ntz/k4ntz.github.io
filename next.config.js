/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    trailingSlash: true,
    images: {
        unoptimized: true,
    },
    env: {
        LAST_UPDATED: process.env.LAST_UPDATED,
    },
}

module.exports = nextConfig
