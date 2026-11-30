import { Link } from "react-router-dom";
import {
  Building,
  Globe,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  Clock,
  Users,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { CONTACT_INFO } from "@/data/siteData";

const CareersPage = () => {
  return (
    <Layout>
      <PageHeader 
        // subtitle="Присъединете се към нас"
        title="Кариери"
        description="Открийте вашата следваща кариерна възможност в Outsource Point"
      />

      {/* Why Work With Us */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Защо да работите при нас?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2E4A91]/10 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-[#2E4A91]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Сплотен екип
              </h3>
              <p className="text-slate-600">
                Работата при нас е като да си част от голямо семейство. Подкрепяме
                се взаимно и празнуваме успехите заедно.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2ED573]/10 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-[#2ED573]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Гъвкавост
              </h3>
              <p className="text-slate-600">
                Предлагаме гъвкаво работно време и възможност за дистанционна
                работа според позицията.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#2E4A91]/10 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-[#2E4A91]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Развитие
              </h3>
              <p className="text-slate-600">
                Инвестираме в обучението и развитието на нашите служители.
                Възможности за кариерно израстване.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Открити позиции
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Bulgarian Language */}
            <div
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 card-hover"
              data-testid="career-bulgarian"
            >
              <div className="w-14 h-14 rounded-xl bg-[#2E4A91]/10 flex items-center justify-center mb-6">
                <Building className="w-7 h-7 text-[#2E4A91]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Работа с български език
              </h3>
              <p className="text-slate-600 mb-6">
                Кол център работата е подходяща за много хора, независимо от
                възрастта, опита или образованието. Най-важни са мотивацията и
                доброто отношение.
              </p>
              <h4 className="font-semibold text-slate-800 mb-3">
                Какво ще правите:
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Отговаряне на телефонни обаждания
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Обработка на имейли и съобщения
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Решаване на клиентски запитвания
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Провеждане на изходящи обаждания
                </li>
              </ul>
              <h4 className="font-semibold text-slate-800 mb-3">Изисквания:</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Добри комуникативни умения
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Мотивация и желание за работа
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Компютърна грамотност
                </li>
              </ul>
            </div>

            {/* English Language */}
            <div
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 card-hover"
              data-testid="career-english"
            >
              <div className="w-14 h-14 rounded-xl bg-[#2ED573]/10 flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-[#2ED573]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Работа с английски език
              </h3>
              <p className="text-slate-600 mb-6">
                Огромно търсене на служители в кол центрове с английски език в
                България. Мечта за много млади хора, която изгражда професионална
                етика и позволява постоянна езикова практика.
              </p>
              <h4 className="font-semibold text-slate-800 mb-3">
                Какво ще правите:
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Комуникация с международни клиенти
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Техническа поддръжка на английски
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Продажби и консултации
                </li>
              </ul>
              <h4 className="font-semibold text-slate-800 mb-3">Изисквания:</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Отлично владеене на английски език
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Добри комуникативни умения
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Желание за развитие
                </li>
              </ul>
            </div>

            {/* Remote Work */}
            <div
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 card-hover"
              data-testid="career-remote"
            >
              <div className="w-14 h-14 rounded-xl bg-[#2E4A91]/10 flex items-center justify-center mb-6">
                <Briefcase className="w-7 h-7 text-[#2E4A91]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">
                Работа от вкъщи
              </h3>
              <p className="text-slate-600 mb-6">
                След пандемията от 2020 г. много компании възприеха дистанционен
                или хибриден модел на работа. Outsource Point предоставя
                възможности за дистанционна работа.
              </p>
              <h4 className="font-semibold text-slate-800 mb-3">Предимства:</h4>
              <ul className="space-y-2 text-sm text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Гъвкаво работно време
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Работа от всяко място
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Баланс между работа и личен живот
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Спестено време от пътуване
                </li>
              </ul>
              <h4 className="font-semibold text-slate-800 mb-3">Изисквания:</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Стабилна интернет връзка
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Тихо работно място
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2ED573]" />
                  Самоорганизация и дисциплина
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Как да кандидатствате?
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#2E4A91] text-white rounded-full flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">
                  Изпратете CV
                </h4>
                <p className="text-sm text-slate-600">
                  На имейл {CONTACT_INFO.jobsEmail}
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#2E4A91] text-white rounded-full flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">
                  Преглед на CV
                </h4>
                <p className="text-sm text-slate-600">
                  Екипът ни ще прегледа вашата кандидатура
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#2E4A91] text-white rounded-full flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">Интервю</h4>
                <p className="text-sm text-slate-600">
                  Ще ви поканим на разговор
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-[#2ED573] text-slate-900 rounded-full flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">
                  Добре дошли!
                </h4>
                <p className="text-sm text-slate-600">
                  Започвате работа в екипа
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#2E4A91] to-[#243b75] py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Търсите нова кариера?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Изпратете вашето CV и станете част от нашия екип
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`mailto:${CONTACT_INFO.jobsEmail}`}>
              <Button className="bg-white text-[#2E4A91] hover:bg-slate-100 text-lg px-8 h-14 rounded-lg font-semibold">
                <Mail className="mr-2 w-5 h-5" />
                Изпратете CV
              </Button>
            </a>
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10 text-lg px-8 h-14 rounded-lg font-semibold"
              >
                <Phone className="mr-2 w-5 h-5" />
                {CONTACT_INFO.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CareersPage;
