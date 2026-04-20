/**
 * AdminPanel — ადმინისტრატორის მთავარი გვერდი.
 *
 * ამჟამად იყენებს ModeratorPanel-ის იგივე UI-ს.
 * მომავალში admin-სპეციფიკური ფუნქციონალი (სტატისტიკა,
 * bulk actions, სისტემური შეტყობინებები და სხვ.) შეიძლება
 * პირდაპირ აქ დაემატოს ModeratorPanel-ის შეცვლის გარეშე.
 */
import ModeratorPanel from './ModeratorPanel';

export default function AdminPanel() {
  return <ModeratorPanel />;
}
