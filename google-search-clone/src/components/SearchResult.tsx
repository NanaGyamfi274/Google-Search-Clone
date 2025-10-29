interface ResultProps {
  title: string;
  url: string;
  snippet: string;
}

export default function SearchResult({ title, url, snippet }: ResultProps) {
  return (
    <div className="mb-6">
      <a href={url} className="text-blue-700 text-lg font-semibold hover:underline">
        {title}
      </a>
      <p className="text-green-600">{url}</p>
      <p className="text-gray-700">{snippet}</p>
    </div>
  );
}
