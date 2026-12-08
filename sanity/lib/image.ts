import imageUrlBuilder from '@sanity/image-url'
import { sanityClient } from './client'

export const urlFor = (source: Parameters<ReturnType<typeof imageUrlBuilder>['image']>[0]) =>
  imageUrlBuilder(sanityClient).image(source)
