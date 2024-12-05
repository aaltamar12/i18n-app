interface LocaleEmptyStateProps {
  locale: string;
  messageKey: string;
}

export function LocaleEmptyState({ locale, messageKey }: LocaleEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-10 text-center">
      <svg className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
      <p className="text-sm font-medium text-gray-500">
        Translation missing
      </p>
      <p className="text-xs text-gray-400">
        Key <code className="rounded bg-gray-100 px-1 py-0.5 font-mono">{messageKey}</code>{" "}
        not found for locale <strong>{locale}</strong>.
      </p>
    </div>
  );
}
