// Screen 13 · Sign-in and Invitation on a phone (ADR 0053). Rebuild with `npm run design:build -- --page screen-13`.
// DS-Auth-SignIn, DS-Auth-Invite, DS-Auth-Revoked and DS-Auth-States stay hand-made.
// The six DS-Auth-States cards have their own phone boards (F-22).
import { phoneBoard, mount as k } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-13';

const foot = [
  'Входя, вы принимаете ', { link: 'условия использования', href: '#' }, ' и ', { link: 'политику конфиденциальности', href: '#' },
  '. KMS получает от Google только имя, адрес почты и фото профиля.',
];
const account = { name: 'Борис Ким', email: 'boris.kim@example.com' };
const details = [
  { label: 'Пригласила', value: 'Вика', person: true },
  { label: 'Роль', value: 'Участник' },
  { label: 'Для адреса', value: 'boris.kim@example.com' },
  { label: 'Действует до', value: '8 декабря' },
];
const detailsOut = details.map((d) => (d.label === 'Для адреса' ? { ...d, value: 'b•••@example.com' } : d));

// Sign-in has no workspace yet, so the phone shows the card alone on the ground, without a bar.
const card = (attrs, children = '') => k('AuthCard', attrs, children);

export function boards() {
  return [
    phoneBoard('DS-Auth-Phone-SignIn', 'Вход · телефон', 844, {
      body: card({ title: 'Вход в KMS', description: 'Страницы, базы, файлы и поиск по ним в общих пространствах. Аккаунт создаётся при первом входе.', foot: '{{foot}}' },
        k('GoogleButton')),
    }, { foot }),

    phoneBoard('DS-Auth-Phone-Invite', 'Приглашение · телефон, до входа', 844, {
      body: card({ title: 'Вика приглашает вас в «Пепел Вейрмута»', description: 'Войдите через Google аккаунтом, на который пришло приглашение. После входа вы сразу окажетесь в пространстве.',
        details: '{{details}}', foot: 'Адрес скрыт до входа. Без входа приглашение не примется. Если письмо пришло по ошибке, просто закройте страницу.' },
        k('GoogleButton', {}, 'Войти через Google и принять')),
    }, { details: detailsOut }),

    phoneBoard('DS-Auth-Phone-Accept', 'Приглашение · телефон, после входа', 920, {
      body: card({ title: 'Приглашение в «Пепел Вейрмута»', description: 'Вы примете его как этот аккаунт. Пространство появится в списке ваших пространств.',
        details: '{{details}}', account: '{{account}}', foot: 'После принятия вам откроются материалы, к которым у участников есть доступ. Что именно, решает владелец пространства.' },
        k('Button', { size: 'lg', href: '#artboard-DS-Home-Phone' }, 'Принять приглашение') + k('Button', { variant: 'secondary', size: 'lg' }, 'Отклонить')),
    }, { details, account }),

    phoneBoard('DS-Auth-Phone-Error', 'Вход · телефон, ошибка', 844, {
      body: card({ icon: 'warning', tone: 'warning', title: 'Не удалось войти через Google',
        description: 'Окно Google закрылось до конца входа, или Google не ответил. Попробуйте ещё раз. Если окно не открывается, разрешите всплывающие окна для этого сайта.' },
        k('GoogleButton', {}, 'Повторить вход')),
    }, {}),

    phoneBoard('DS-Auth-Phone-Revoked', 'Доступ отозван · телефон', 976, {
      body: card({ icon: 'lock', title: 'У вас больше нет доступа к «Пепел Вейрмута»',
        description: 'Владелец пространства отозвал ваш доступ. Его страницы, базы, файлы и поиск вам больше не открываются, в том числе по сохранённым ссылкам.',
        account: '{{account}}', foot: 'Если это ошибка, попросите владельца пространства пригласить вас снова. Новое приглашение придёт на вашу почту.' })
        + k('WorkspaceList', { items: '{{workspaces}}' }),
    }, {
      account: { ...account, switchLabel: 'Войти другим аккаунтом' },
      workspaces: [{ name: 'Хроники Тальмара', meta: 'Участник · 6 участников' }, { name: 'Личные заметки', meta: 'Владелец' }],
    }),
    // The other sign-in and invitation states of DS-Auth-States (F-22).
    phoneBoard('DS-Auth-Phone-Expired', 'Приглашение истекло · телефон', 844, {
      body: card({ icon: 'clock', title: 'Это приглашение больше не действует',
        description: 'Приглашения действуют 7 дней, и владелец пространства может отменить их раньше. Попросите Вику прислать новое.', account: '{{account}}' },
        k('Button', { variant: 'secondary', size: 'lg', href: '#artboard-DS-Home-Phone' }, 'К моим пространствам')),
    }, { account }),

    phoneBoard('DS-Auth-Phone-OtherAccount', 'Приглашение на другой адрес · телефон', 844, {
      body: card({ icon: 'mail', tone: 'warning', title: 'Приглашение отправлено на другой адрес', description: '{{otherDesc}}', account: '{{account}}' },
        k('GoogleButton', {}, 'Войти другим аккаунтом')),
    }, {
      account: { name: 'Борис Ким', email: 'b.kim@work.example', switchLabel: false },
      otherDesc: ['Вика пригласила ', { strong: 'b•••@example.com' }, ', а вы вошли как b.kim@work.example. Войдите нужным аккаунтом или попросите Вику пригласить этот адрес.'],
    }),

    phoneBoard('DS-Auth-Phone-AlreadyMember', 'Приглашение уже принято · телефон', 844, {
      body: card({ icon: 'check', title: 'Вы уже участник «Пепел Вейрмута»',
        description: 'Вы приняли это приглашение 1 декабря. Повторно принимать его не нужно.', account: '{{account}}' },
        k('Button', { size: 'lg', href: '#artboard-DS-Home-Phone' }, 'Открыть пространство')),
    }, { account }),

    phoneBoard('DS-Auth-Phone-Declined', 'Приглашение отклонено · телефон', 844, {
      body: card({ icon: 'close', title: 'Вы отклонили приглашение в «Пепел Вейрмута»',
        description: 'Ссылка больше не действует. Если передумаете, попросите Вику пригласить вас снова.', account: '{{account}}' },
        k('Button', { variant: 'secondary', size: 'lg', href: '#artboard-DS-Home-Phone' }, 'К моим пространствам')),
    }, { account }),

    phoneBoard('DS-Auth-Phone-Pending', 'Вход · телефон, окно Google', 844, {
      body: card({ title: 'Вход в KMS', description: 'Завершите вход в окне Google. Если окна не видно, вернитесь на вкладку с ним.' },
        k('GoogleButton', { state: 'pending' })),
    }, {}),

    phoneBoard('DS-Auth-Phone-Offline', 'Нет связи · телефон', 844, {
      body: card({ icon: 'cloudOff', tone: 'warning', title: 'Нет связи с KMS',
        description: 'Проверьте интернет и повторите. Ссылка из приглашения остаётся действительной до 8 декабря.' },
        k('Button', { variant: 'secondary', size: 'lg', icon: 'refresh', href: '#artboard-DS-Auth-Phone-Invite' }, 'Повторить')),
    }, {}),
  ];
}
