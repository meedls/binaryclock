#include <napi.h>
#include <chrono>
#include <ctime>
#include <iomanip>
#include <sstream>

Napi::String getTime(const Napi::CallbackInfo& info) {
    Napi::Env env = info.Env();

    // Получаем текущее время
    auto now = std::chrono::system_clock::now();
    std::time_t t = std::chrono::system_clock::to_time_t(now);

    // Конвертируем в локальное время
    std::tm* tm_ptr = std::localtime(&t);

    // Форматируем как HH:MM:SS
    std::ostringstream oss;
    oss << std::put_time(tm_ptr, "%H:%M:%S");

    return Napi::String::New(env, oss.str());
}

Napi::Object Init(Napi::Env env, Napi::Object exports) {
    exports.Set("getTime", Napi::Function::New(env, getTime));
    return exports;
}

NODE_API_MODULE(addon, Init)
