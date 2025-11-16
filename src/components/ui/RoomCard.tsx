// src/components/ui/RoomCard.tsx
import Link from 'next/link';

export interface RoomCardProps {
  name: string;
  price: string;
  image: string;
  rating?: number;
}

export default function RoomCard({ name, price, image, rating }: RoomCardProps) {
  return (
    <div className="col-md-4 col-sm-6 col-xs-12">
      <div className="probootstrap-room">
        <Link href="/booking">
          <img src={image} className="img-responsive" alt={name} />
        </Link>
        <div className="text">
          <h3>{name}</h3>
          <p>
            Mulai dari <strong>{price}</strong>
          </p>
          {typeof rating === 'number' && (
            <div className="post-meta mb30">
              <ul>
                <li>
                  <span className="review-rate">{rating.toFixed(1)}</span>{' '}
                  <i className="icon-star" />
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
