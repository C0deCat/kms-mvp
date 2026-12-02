// Screen 13 · Sign-in and Invitation on a phone (ADR 0053). Rebuild with `npm run design:build -- --page screen-13`.
// DS-Auth-SignIn, DS-Auth-Invite, DS-Auth-Revoked and DS-Auth-States stay hand-made.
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

    phoneBoard('DS-Auth-Phone-Accept', 'Приглашение · телефон, после входа', 888, {
      body: card({ title: 'Приглашение в «Пепел Вейрмута»', description: 'Вы примете его как этот аккаунт. Пространство появится в списке ваших пространств.',
        details: '{{details}}', account: '{{account}}', foot: 'После принятия вам откроются материалы, к которым у участников есть доступ. Что именно, решает владелец пространства.' },
        k('Button', { size: 'lg', href: '#artboard-DS-Home-Phone' }, 'Принять приглашение') + k('Button', { variant: 'secondary', size: 'lg' }, 'Отклонить')),
    }, { details, account }),

    phoneBoard('DS-Auth-Phone-Error', 'Вход · телефон, ошибка', 844, {
      body: card({ icon: 'warning', tone: 'warning', title: 'Не удалось войти через Google',
        description: 'Окно Google закрылось до конца входа, или Google не ответил. Попробуйте ещё раз. Если окно не открывается, разрешите всплывающие окна для этого сайта.' },
        k('GoogleButton', {}, 'Повторить вход')),
    }, {}),

    phoneBoard('DS-Auth-Phone-Revoked', 'Доступ отозван · телефон', 940, {
      body: card({ icon: 'lock', title: 'У вас больше нет доступа к «Пепел Вейрмута»',
        description: 'Владелец пространства отозвал ваш доступ. Его страницы, базы, файлы и поиск вам больше не открываются, в том числе по сохранённым ссылкам.',
        account: '{{account}}', foot: 'Если это ошибка, попросите владельца пространства пригласить вас снова. Новое приглашение придёт на вашу почту.' })
        + k('WorkspaceList', { items: '{{workspaces}}' }),
    }, {
      account: { ...account, switchLabel: 'Войти другим аккаунтом' },
      workspaces: [{ name: 'Хроники Тальмара', meta: 'Участник · 6 участников' }, { name: 'Личные заметки', meta: 'Владелец' }],
    }),
  ];
}
