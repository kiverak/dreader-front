import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Moon, Sun, Search, User, LogIn, ArrowRight, Send, Twitter, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NEWS_CATEGORIES = [
  { id: 'tech', title: 'Технологии', news: ['AI-модель нового поколения бьет рекорды', 'Релиз нового процессора от Apple', 'Квантовые компьютеры изменят мир'] },
  { id: 'business', title: 'Бизнес', news: ['Индексы на биржах обновили максимум', 'Стартап привлек $50 млн инвестиций', 'Новые налоги для IT-сектора'] },
  { id: 'politics', title: 'Политика', news: ['Саммит G20: основные итоги дня', 'Выборы: предварительные результаты', 'Новый законопроект одобрен в чтении'] },
  { id: 'science', title: 'Наука', news: ['Открыта новая экзопланета', 'Исследование: влияние сна на продуктивность', 'Марсоход прислал новые снимки'] },
  { id: 'health', title: 'Здоровье', news: ['Новый метод лечения обнаружен учеными', 'Как правильно питаться осенью', 'Статистика ВОЗ за текущий год'] },
  { id: 'culture', title: 'Культура', news: ['Анонс нового фильма Кристофера Нолана', 'Итоги главной музыкальной премии', 'Самые популярные сериалы месяца'] },
];

const SOCIAL_LINKS: Record<string, { telegram: string, threads: string, twitter: string }> = {
  tech: { telegram: 't.me/dreader_tech', threads: 'threads.net/@dreader_tech', twitter: 'x.com/dreader_tech' },
  business: { telegram: 't.me/dreader_biz', threads: 'threads.net/@dreader_biz', twitter: 'x.com/dreader_biz' },
  politics: { telegram: 't.me/dreader_pol', threads: 'threads.net/@dreader_pol', twitter: 'x.com/dreader_pol' },
  science: { telegram: 't.me/dreader_sci', threads: 'threads.net/@dreader_sci', twitter: 'x.com/dreader_sci' },
  health: { telegram: 't.me/dreader_health', threads: 'threads.net/@dreader_health', twitter: 'x.com/dreader_health' },
  culture: { telegram: 't.me/dreader_cult', threads: 'threads.net/@dreader_cult', twitter: 'x.com/dreader_cult' },
};

export default function Home() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(NEWS_CATEGORIES[0].id);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="font-serif text-2xl font-bold tracking-tight">
              Dreader
            </a>
            <div className="hidden md:flex relative w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-foreground transition-colors" />
              <Input
                type="search"
                placeholder="Поиск новостей..."
                className="pl-10 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-1 transition-all rounded-full h-9"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
                className="rounded-full hover:bg-muted/50"
              >
                {currentTheme === "dark" ? (
                  <Sun className="h-[1.2rem] w-[1.2rem]" />
                ) : (
                  <Moon className="h-[1.2rem] w-[1.2rem]" />
                )}
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
            
            {isLoggedIn ? (
              <Button variant="default" className="rounded-full gap-2 px-5 font-medium" onClick={() => setIsLoggedIn(false)}>
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Личный кабинет</span>
              </Button>
            ) : (
              <Button variant="default" className="rounded-full gap-2 px-5 font-medium" onClick={() => setIsLoggedIn(true)}>
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Войти</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero & Slider Section */}
        <section className="container mx-auto px-4 py-16 md:py-24 space-y-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
              Ваши новости<br />
              <span className="text-muted-foreground font-sans font-light tracking-normal text-3xl md:text-4xl">В вашем ритме</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Персонализированная рассылка по выбранным категориям. Читайте в браузере или получайте подборки мгновенно, раз в день или раз в неделю.
            </p>
          </div>

          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Картина дня</h2>
            </div>
            
            <Carousel
              opts={{
                align: "start",
                loop: false,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 md:-ml-6">
                {NEWS_CATEGORIES.map((category) => (
                  <CarouselItem key={category.id} className="pl-4 md:pl-6 sm:basis-1/2 lg:basis-1/3">
                    <Card className="h-full flex flex-col bg-card/60 hover:bg-card/80 transition-colors border border-border/40 hover:border-border/80 shadow-md rounded-2xl group">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-xl flex items-center justify-between font-sans font-semibold tracking-tight">
                          {category.title}
                          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors group-hover:translate-x-1 duration-300" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <ul className="space-y-5">
                          {category.news.map((newsItem, idx) => (
                            <li key={idx} className="cursor-pointer group/item">
                              <div className="flex gap-4">
                                <span className="text-muted-foreground/40 font-mono text-sm mt-0.5 group-hover/item:text-foreground/40 transition-colors">0{idx + 1}</span>
                                <p className="text-sm font-medium leading-relaxed text-foreground/80 group-hover/item:text-foreground transition-colors">
                                  {newsItem}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="pt-6 border-t border-border/10">
                        <Button variant="ghost" size="sm" className="w-full text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-transparent px-0 justify-start">
                          Все новости
                        </Button>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-end gap-2 mt-6">
                <CarouselPrevious className="static translate-x-0 translate-y-0 h-10 w-10 border-border/50 hover:bg-muted/50 bg-transparent" />
                <CarouselNext className="static translate-x-0 translate-y-0 h-10 w-10 border-border/50 hover:bg-muted/50 bg-transparent" />
              </div>
            </Carousel>
          </div>
        </section>

        {/* Categories & Socials */}
        <section className="bg-muted/30 border-y border-border/30 py-20">
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-3xl font-bold">Оставайтесь на связи</h2>
              <p className="text-muted-foreground text-lg">
                Выберите интересующую категорию, чтобы подписаться на наши каналы в Telegram, Threads и X (Twitter).
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {NEWS_CATEGORIES.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  className={`rounded-full px-6 transition-all duration-300 font-medium border-border/50 ${
                    selectedCategory === cat.id 
                      ? "shadow-md scale-105" 
                      : "hover:scale-105 hover:bg-card bg-transparent"
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.title}
                </Button>
              ))}
            </div>

            <div className="max-w-4xl mx-auto pt-4 h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="grid gap-4 sm:grid-cols-3"
                >
                  <a 
                    href={`https://${SOCIAL_LINKS[selectedCategory].telegram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-card border border-border/40 hover:border-foreground/20 hover:shadow-sm transition-all group"
                  >
                    <div className="h-14 w-14 rounded-full bg-foreground/5 text-foreground flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0088cc] group-hover:text-white transition-all duration-300">
                      <Send className="h-6 w-6 ml-1" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-lg mb-1">Telegram</p>
                      <p className="text-sm text-muted-foreground truncate w-full">
                        {SOCIAL_LINKS[selectedCategory].telegram}
                      </p>
                    </div>
                  </a>

                  <a 
                    href={`https://${SOCIAL_LINKS[selectedCategory].threads}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-card border border-border/40 hover:border-foreground/20 hover:shadow-sm transition-all group"
                  >
                    <div className="h-14 w-14 rounded-full bg-foreground/5 text-foreground flex items-center justify-center group-hover:scale-110 group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                      <MessageCircle className="h-7 w-7" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-lg mb-1">Threads</p>
                      <p className="text-sm text-muted-foreground truncate w-full">
                        {SOCIAL_LINKS[selectedCategory].threads}
                      </p>
                    </div>
                  </a>

                  <a 
                    href={`https://${SOCIAL_LINKS[selectedCategory].twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-card border border-border/40 hover:border-foreground/20 hover:shadow-sm transition-all group"
                  >
                    <div className="h-14 w-14 rounded-full bg-foreground/5 text-foreground flex items-center justify-center group-hover:scale-110 group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all duration-300">
                      <Twitter className="h-6 w-6" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-lg mb-1">X</p>
                      <p className="text-sm text-muted-foreground truncate w-full">
                        {SOCIAL_LINKS[selectedCategory].twitter}
                      </p>
                    </div>
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-12 bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground">
          <p className="font-serif text-2xl font-bold text-foreground">Dreader.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-foreground transition-colors">О проекте</a>
            <a href="#" className="hover:text-foreground transition-colors">Правила</a>
            <a href="#" className="hover:text-foreground transition-colors">Реклама</a>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Dreader. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}