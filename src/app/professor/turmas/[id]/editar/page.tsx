"use client";
import TurmaForm from "@/components/TurmaForm";
import { useTurma } from "@/lib/hooks";
export default function Editar() { const t = useTurma(); return t ? <TurmaForm t={t} /> : null; }
