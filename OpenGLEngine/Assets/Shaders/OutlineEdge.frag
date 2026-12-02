#version 410 core

in vec2 fragUv;

uniform sampler2D mask;
uniform sampler2D sceneDepth;
uniform vec3 outlineColor;
uniform int radius;

out vec4 outColor;

void main()
{
    vec2 texel = 1.0 / vec2(textureSize(mask, 0));
    if (texture(mask, fragUv).r > 0.0)
        discard;
    float nearest = 2.0;
    bool plain = false;
    for (int x = -radius; x <= radius; x++)
    {
        for (int y = -radius; y <= radius; y++)
        {
            if (x * x + y * y > radius * radius + 1)
                continue;
            float depth = texture(mask, fragUv + vec2(x, y) * texel).r;
            if (depth > 2.5)
                plain = true;
            else if (depth > 0.0)
                nearest = min(nearest, depth);
        }
    }
    if (plain)
    {
        outColor = vec4(outlineColor, 1.0);
        return;
    }
    if (nearest > 1.5)
        discard;
    if (texture(sceneDepth, fragUv).r < nearest - 0.00004)
        discard;
    outColor = vec4(outlineColor, 1.0);
}
