import { shareImage } from '../share-image';

export function GET(request, { params }) {
  return shareImage(params, 'opengraph');
}
