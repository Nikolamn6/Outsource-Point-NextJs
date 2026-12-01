'use client';

import { Toaster } from '@/components/ui/sonner';

// Success/error pop-ups for the forms. Rendered only on the pages that have a
// form (Контакти, Запазете час), so the toast library is not loaded elsewhere.
const FormToaster = () => <Toaster position="top-center" richColors />;

export default FormToaster;
