import { Link } from 'react-router-dom';
import { isExternalHref } from '../../utils/fill';

/** Router <Link> for site paths, plain <a> (new tab) for admin-entered external URLs. */
export default function SmartLink({ to, children, ...rest }) {
  if (isExternalHref(to)) {
    const newTab = /^(https?:)?\/\//i.test(to);
    return (
      <a href={to} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to || '/'} {...rest}>
      {children}
    </Link>
  );
}
