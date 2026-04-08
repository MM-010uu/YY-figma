import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <div className="text-9xl font-bold text-blue-600 mb-4">404</div>
        <h1 className="text-3xl font-bold mb-4">页面未找到</h1>
        <p className="text-gray-600 mb-8">
          抱歉，您访问的页面不存在或已被移除
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link to="/home">
              <Home className="size-4 mr-2" />
              返回首页
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/education">
              <Search className="size-4 mr-2" />
              浏览课程
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}