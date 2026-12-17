import { useBoolean, useCopy, useDisclosure, useToggle } from '@siberiacancode/reactuse';
import {
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Ellipsis,
  FolderPlus,
  Plus,
  Search,
  X
} from 'lucide-react';
import { useState } from 'react';

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  Button,
  Chip,
  Empty,
  EmptyTitle,
  IconButton,
  Input,
  Textarea,
  Typography
} from '../../src/components/atoms';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../../src/components/molecules';
import { ThemeProvider } from '../../src/theme';
import preview from '../preview';

import styles from './overview.module.css';

const SORT_OPTIONS = ['Сначала новые', 'Популярные', 'По алфавиту'];
const TASKS = ['Пиццерия', 'Кинотеатр'];
const STACK = ['React', 'TypeScript', 'Next.js', 'Vue', 'Node.js', 'Go', 'Python'];
const COMMANDS = ['pnpm add', 'npm install', 'yarn add'];
const SECTIONS = ['Требования', 'Бэкенд API', 'Макет в Figma'];

const focusProject = () => document.getElementById('repository')?.focus();

const CopyButton = ({
  text,
  author = false,
  large = false
}: {
  text: string;
  author?: boolean;
  large?: boolean;
}) => {
  const clipboard = useCopy();
  const [failed, setFailed] = useBoolean();
  const copied = clipboard.copied && clipboard.value === text;
  const status = failed ? 'Не удалось скопировать' : copied ? 'Скопировано' : 'Копировать';
  const Icon = failed ? X : copied ? Check : author ? Ellipsis : Copy;

  const copy = async () => {
    setFailed(false);
    try {
      await clipboard.copy(text);
    } catch {
      setFailed(true);
    }
  };

  return (
    <IconButton
      aria-label={status}
      shape='round'
      size={large ? 'md' : 'sm'}
      title={status}
      variant={author ? 'ghost' : 'secondary'}
      onBlur={() => setFailed(false)}
      onClick={copy}
    >
      <Icon />
    </IconButton>
  );
};

const ExampleSelect = ({
  options,
  label,
  small = false
}: {
  options: string[];
  label: string;
  small?: boolean;
}) => (
  <Select defaultValue={options[0]}>
    <SelectTrigger aria-label={label} size={small ? 'sm' : 'md'}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option} value={option}>
          {option}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

const Controls = () => {
  const [revision, setRevision] = useState(0);
  const [message, setMessage] = useState('');
  return (
    <section key={revision} className={styles.card}>
      <div className={styles.row}>
        {(['primary', 'secondary', 'outline'] as const).map((variant) => (
          <Button
            key={variant}
            render={
              <a
                href={`./?path=/story/components-atoms-button--${variant === 'primary' ? 'playground' : 'matrix'}`}
                target='_top'
              />
            }
            nativeButton={false}
            size='sm'
            variant={variant}
          >
            {variant === 'primary' ? (
              <>
                Button <ArrowRight />
              </>
            ) : variant === 'secondary' ? (
              'Secondary'
            ) : (
              'Outline'
            )}
          </Button>
        ))}
      </div>
      <Input aria-label='Ник' placeholder='Ник' />
      <Textarea
        aria-label='Сообщение'
        placeholder='Сообщение'
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <div className={styles.row}>
        <Chip defaultPressed icon={null} size='sm' variant='primary'>
          React
        </Chip>
        <Chip icon={null} size='sm' variant='primary'>
          Vue
        </Chip>
        <Chip defaultPressed icon={null} size='sm' variant='accent'>
          Новое
        </Chip>
        <span className={styles.spacer} />
        <CopyButton text={message} />
        <IconButton aria-label='Добавить проект' shape='round' size='sm' onClick={focusProject}>
          <Plus />
        </IconButton>
      </div>
      <div className={styles.row}>
        <ExampleSelect small label='Сортировка' options={SORT_OPTIONS} />
        <Button
          size='sm'
          variant='ghost'
          onClick={() => {
            setRevision(revision + 1);
            setMessage('');
          }}
        >
          Сбросить
        </Button>
      </div>
    </section>
  );
};

const Authors = () => (
  <section className={styles.card}>
    <h2>Авторы</h2>
    <p>Кто собрал задание «Пиццерия»</p>
    {['debabin', 'masha_k'].map((name, index) => (
      <div key={name} className={styles.author}>
        <Avatar className={index ? styles.accentAvatar : undefined}>
          <AvatarFallback>{index ? 'МК' : 'ДС'}</AvatarFallback>
          {!index && <AvatarBadge />}
        </Avatar>
        <div>
          <b>{name}</b>
          <small>{index ? 'Макет в Figma' : 'Бэкенд API'}</small>
        </div>
        <span className={styles.spacer} />
        <CopyButton author text={name} />
      </div>
    ))}
    <div className={styles.author}>
      <AvatarGroup>
        {['ИВ', 'АГ', '+8'].map((initials) => (
          <Avatar key={initials} className={initials === 'АГ' ? styles.accentAvatar : undefined}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <small>решают сейчас</small>
    </div>
  </section>
);

const Project = () => {
  const [submitted, setSubmitted] = useBoolean();
  return (
    <form
      className={styles.card}
      onChange={() => setSubmitted(false)}
      onReset={() => setSubmitted(false)}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2>Отправить решение</h2>
      <p>Ссылка попадёт в галерею проектов</p>
      <div className={styles.field}>
        Задание
        <ExampleSelect label='Задание' options={TASKS} />
      </div>
      <label className={styles.field}>
        Репозиторий
        <Input required defaultValue='github.com/ivan/pizza' id='repository' />
      </label>
      <label className={styles.field}>
        Комментарий
        <Textarea placeholder='Что получилось, что нет' />
      </label>
      <div className={styles.actions}>
        <Button type='submit'>{submitted ? 'Готово (демо)' : 'Отправить'}</Button>
        <Button type='reset' variant='outline'>
          Отмена
        </Button>
      </div>
    </form>
  );
};

const Stack = () => {
  const [selected, setSelected] = useState(STACK.slice(0, 2));
  return (
    <section className={styles.card}>
      <div className={styles.between}>
        <h2>Стек</h2>
        <Button size='sm' variant='ghost' onClick={() => setSelected([])}>
          Сбросить
        </Button>
      </div>
      <p>
        {
          [
            'Найдено 36 заданий',
            'Найдено 24 задания',
            'Найдено 12 заданий',
            'Найдено 8 заданий',
            'Найдено 6 заданий',
            'Найдено 3 задания',
            'Найдено 2 задания'
          ][selected.length]
        }
      </p>
      <div className={styles.tags}>
        {STACK.map((tag) => (
          <Chip
            key={tag}
            disabled={tag === 'Python'}
            icon={<Check />}
            pressed={selected.includes(tag)}
            size='sm'
            variant='primary'
            onPressedChange={(pressed) =>
              setSelected(pressed ? [...selected, tag] : selected.filter((item) => item !== tag))
            }
          >
            {tag}
          </Chip>
        ))}
      </div>
    </section>
  );
};

const Sorting = () => {
  const menu = useDisclosure(true);
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  return (
    <section className={styles.card}>
      <h2>Сортировка</h2>
      <div className={styles.sort}>
        <button aria-expanded={menu.opened} onClick={() => menu.toggle()}>
          {sort}
          <ChevronDown size={14} />
        </button>
        {menu.opened && (
          <div className={styles.menu}>
            <small>Порядок</small>
            {SORT_OPTIONS.map((option) => (
              <button
                key={option}
                aria-pressed={option === sort}
                onClick={() => {
                  setSort(option);
                  menu.close();
                }}
              >
                {option}
                {option === sort && <Check size={16} />}
              </button>
            ))}
            <hr />
            <button disabled>По сложности</button>
          </div>
        )}
      </div>
    </section>
  );
};

const Installation = () => {
  const [command, setCommand] = useState(COMMANDS[0]);
  const text = `${command} @siberiacancode/uikit`;
  return (
    <section className={styles.card} id='install'>
      <h2>Установка</h2>
      <p>Один пакет и base.css</p>
      <div className={styles.tags}>
        {COMMANDS.map((item) => (
          <Chip
            key={item}
            icon={null}
            pressed={command === item}
            size='sm'
            variant='primary'
            onPressedChange={() => setCommand(item)}
          >
            {item.split(' ')[0]}
          </Chip>
        ))}
      </div>
      <code>$ {text}</code>
      <div className={styles.between}>
        <small>React 19 · CSS Modules</small>
        <CopyButton text={text} />
      </div>
    </section>
  );
};

const DrawerPreview = () => {
  const [section, toggleSection] = useToggle([SECTIONS[1], SECTIONS[2], SECTIONS[0]]);
  const page = SECTIONS.indexOf(section);
  return (
    <section className={styles.drawer}>
      <h2>Drawer</h2>
      <p>Оглавление в мобилке</p>
      <div className={styles.sheet}>
        <small>На этой странице</small>
        {SECTIONS.map((item) => (
          <button key={item} aria-current={section === item} onClick={() => toggleSection(item)}>
            {item}
          </button>
        ))}
        <div className={styles.row}>
          <Button
            disabled={!page}
            variant='secondary'
            onClick={() => toggleSection(SECTIONS[page - 1])}
          >
            <ArrowLeft />
            Назад
          </Button>
          <Button
            disabled={page === SECTIONS.length - 1}
            variant='secondary'
            onClick={() => toggleSection()}
          >
            Далее
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
};

const OverviewShowcase = () => (
  <main className={styles.overview} lang='ru'>
    <header className={styles.hero}>
      <Button size='sm' variant='secondary' onClick={focusProject}>
        🧩 Кит для заданий <ArrowRight />
      </Button>
      <h1>Компоненты juniorsbootcamp</h1>
      <p>
        Собирай задания из тех же кнопок, полей и селектов, что и сайт. Подключил пакет — и твоя
        пиццерия или кинотеатр выглядят как juniorsbootcamp.
      </p>
      <div className={styles.row}>
        <Button onClick={() => document.getElementById('install')?.scrollIntoView()}>
          Начать <ArrowRight />
        </Button>
        <Button
          variant='secondary'
          onClick={() => document.getElementById('components')?.scrollIntoView()}
        >
          Все компоненты
        </Button>
      </div>
    </header>
    <div className={styles.grid} id='components'>
      <div className={styles.column}>
        <Controls />
        <Authors />
        <div className={styles.card}>
          <div className={styles.crumbs}>
            Задания
            <ChevronRight />
            Пиццерия
            <ChevronRight />
            <span>Бэкенд API</span>
          </div>
        </div>
      </div>
      <div className={styles.column}>
        <Project />
        <Stack />
      </div>
      <div className={styles.column}>
        <section className={styles.card}>
          <Empty>
            <span className={styles.folder}>
              <FolderPlus size={20} />
            </span>
            <EmptyTitle>Пока пусто</EmptyTitle>
            <p>Добавь первый проект — он появится в профиле</p>
            <Button onClick={focusProject}>
              <Plus />
              Добавить проект
            </Button>
          </Empty>
        </section>
        <Sorting />
        <section className={styles.card}>
          <small>Typography</small>
          <strong className={styles.aa}>Aa</strong>
          <Typography variant='title-md'>title-md</Typography>
          <p>body-sm — описания и подписи под заголовками</p>
        </section>
      </div>
      <div className={styles.column}>
        <Installation />
        <section className={styles.card}>
          <h2>IconButton</h2>
          <div className={styles.icons}>
            <IconButton aria-label='Добавить' shape='round' onClick={focusProject}>
              <Plus />
            </IconButton>
            <CopyButton large text='@siberiacancode/uikit' />
            <IconButton asChild aria-label='По левому краю' shape='round' variant='outline'>
              <a href='./?path=/story/components-atoms-icon-button--playground' target='_top'>
                <AlignLeft />
              </a>
            </IconButton>
            <IconButton asChild aria-label='Поиск' variant='ghost'>
              <a href='./?path=/story/components-atoms-icon-button--playground' target='_top'>
                <Search />
              </a>
            </IconButton>
            <IconButton asChild aria-label='По правому краю' variant='secondary'>
              <a href='./?path=/story/components-atoms-icon-button--playground' target='_top'>
                <AlignRight />
              </a>
            </IconButton>
          </div>
        </section>
        <DrawerPreview />
      </div>
    </div>
  </main>
);

const OverviewDocsPage = () => (
  <ThemeProvider>
    <OverviewShowcase />
  </ThemeProvider>
);

const meta = preview.meta({
  component: OverviewShowcase,
  title: 'Overview',
  parameters: {
    docs: {
      page: OverviewDocsPage
    },
    layout: 'fullscreen',
    options: {
      showPanel: false,
      showToolbar: false
    }
  }
});

export const Overview = meta.story({});
