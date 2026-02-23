import { useState } from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { InputMask } from "@react-input/mask";
import { CheckCircle2, Loader2, MapPin } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(3, "Nome completo é obrigatório"),
  cpf: z.string().min(14, "CPF inválido"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(15, "Celular inválido"),
  cep: z.string().min(9, "CEP inválido"),
  street: z.string().min(3, "Rua é obrigatória"),
  number: z.string().min(1, "Número é obrigatório"),
  complement: z.string().optional(),
  city: z.string().min(2, "Cidade é obrigatória"),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const handleCepBlur = async (e: React.FocusEvent<HTMLInputElement>) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setValue('street', data.logradouro);
          setValue('city', data.localidade);
        }
      } catch (error) {
        console.error("Erro ao buscar CEP", error);
      }
    }
  };

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true);
    
    const whatsappNumber = '554550000000'; // Substitua pelo número de WhatsApp da empresa
    const message = `Nova solicitação de viabilidade:\nNome: ${data.fullName}\nCPF: ${data.cpf}\nEmail: ${data.email}\nTelefone: ${data.phone}\nCEP: ${data.cep}\nRua: ${data.street}\nNúmero: ${data.number}\nComplemento: ${data.complement || 'N/A'}\nCidade: ${data.city}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="viabilidade" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-brand-600/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-sm font-semibold mb-6">
              <MapPin className="w-4 h-4" />
              Consulte sua região
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Verifique a <span className="text-brand-400">viabilidade</span> na sua rua
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              Preencha os dados ao lado para sabermos se a Nova Fibra Brasil já chegou até você. 
              Nossa equipe entrará em contato rapidamente para finalizar a instalação.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Instalação Grátis</h4>
                  <p className="text-sm text-slate-400">Para todos os planos</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Suporte Humanizado</h4>
                  <p className="text-sm text-slate-400">Atendimento 24h via WhatsApp</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-2xl relative"
          >
            {isSuccess ? (
              <div className="absolute inset-0 bg-white rounded-3xl flex flex-col items-center justify-center p-8 text-center z-20">
                <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-brand-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Dados enviados!</h3>
                <p className="text-slate-600">
                  Nossa equipe verificará a viabilidade e entrará em contato em instantes via WhatsApp.
                </p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-4">
                {/* Dados Pessoais */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
                  <input
                    {...register("fullName")}
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                    placeholder="Digite seu nome"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CPF</label>
                    <InputMask
                      mask="___.___.___-__"
                      replacement="_"
                      {...register("cpf")}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                      placeholder="000.000.000-00"
                    />
                    {errors.cpf && <p className="text-red-500 text-xs mt-1">{errors.cpf.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Celular (WhatsApp)</label>
                    <InputMask
                      mask="(__) _____-____"
                      replacement="_"
                      {...register("phone")}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                      placeholder="(00) 00000-0000"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                    placeholder="seu@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {/* Endereço */}
                <div className="pt-2 border-t border-slate-100">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Endereço de Instalação</h4>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="col-span-1">
                      <label className="block text-sm font-medium text-slate-700 mb-1">CEP</label>
                      <InputMask
                        mask="_____-___"
                        replacement="_"
                        {...register("cep")}
                        onBlur={(e) => {
                          register("cep").onBlur(e);
                          handleCepBlur(e);
                        }}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                        placeholder="00000-000"
                      />
                      {errors.cep && <p className="text-red-500 text-xs mt-1">{errors.cep.message}</p>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Cidade</label>
                      <input
                        {...register("city")}
                        type="text"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                        placeholder="Sua cidade"
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="col-span-3">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Rua</label>
                      <input
                        {...register("street")}
                        type="text"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                        placeholder="Nome da rua"
                      />
                      {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Número</label>
                      <input
                        {...register("number")}
                        type="text"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                        placeholder="123"
                      />
                      {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Complemento (Opcional)</label>
                    <input
                      {...register("complement")}
                      type="text"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-400"
                      placeholder="Apto, Bloco, Casa 2..."
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-lg transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verificando...
                  </>
                ) : (
                  "Verificar Viabilidade"
                )}
              </button>
              <p className="text-xs text-center text-slate-500 mt-4">
                Seus dados estão seguros. Não enviamos spam.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
