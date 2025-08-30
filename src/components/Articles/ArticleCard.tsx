import React from "react";
import {Calendar, User, Eye} from "lucide-react";
import type {Article} from "../../types";
import {articlesAPI} from "../../utils/api";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({article}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    return status === "published"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
          {article.title}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
            article.status
          )}`}
        >
          {article.status}
        </span>
      </div>

      {/* Content Preview */}
      <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
        {article.content.substring(0, 150)}...
      </p>

      {/* Metadata */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{formatDate(article.createdAt)}</span>
          </div>
        </div>
        <button className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
          <Eye className="h-4 w-4 mr-1" />
          <span>View</span>
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;
