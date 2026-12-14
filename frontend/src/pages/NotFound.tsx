import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/SEO';

interface NotFoundProps {
  title?: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFound({
  title = 'Page Not Found',
  message = 'The page you are looking for does not exist or may have been moved.',
  backTo = '/',
  backLabel = 'Back to Home',
}: NotFoundProps) {
  return (
    <div className="py-24 sm:py-32 bg-background min-h-[70vh] flex items-center">
      <SEO
        title={`${title} (404) | Kosmico Wellness`}
        description={message}
        noindex={true}
      />
      <Container className="text-center max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary/70 mb-3">
          404 Error
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
          {title}
        </h1>
        <p className="text-text-muted mb-8">{message}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to={backTo}>
            <Button>{backLabel}</Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline">Browse Shop</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
